import * as T from 'three';
import type {PieceSymbol} from 'chess.js';
import type {Cue} from '../audio/GameAudio';
import {attach,carved,surface} from './Carving';
import {pieceHeight} from './Figures';
import {pivot,star} from './Regalia';

export const ease=T.MathUtils.smoothstep;
export const mix=T.MathUtils.lerp;
export const phase=(time:number,a:number,b:number)=>T.MathUtils.clamp((time-a)/(b-a),0,1);
export const pulse=(time:number,a:number,b:number)=>Math.sin(Math.PI*ease(time,a,b));
export const arc=(t:number)=>4*t*(1-t);
export const tau=Math.PI*2;

// Width and height describe the action to keep in frame, in board squares.
export interface Shot{
  x:number;y:number;width:number;height:number;pan:number;tilt:number;
}

export interface Performance{
  duration:number;
  sample:number;
  cues:[number,Cue][];
  pose:(time:number)=>Shot;
  dispose?:()=>void;
}

export function paint(color:number){
  return new T.MeshBasicMaterial({color,toneMapped:false,side:T.DoubleSide});
}

export function flare(parent:T.Group,color:number,radius:number){
  const mat=new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color(color)},strength:{value:0}},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec2 v;
      void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;
      uniform vec3 tint;
      uniform float strength;
      void main(){
        float d=length(v);
        float a=pow(max(0.,1.-d),3.);
        gl_FragColor=vec4(tint,a*strength);
      }`
  });
  const mesh=attach(parent,new T.PlaneGeometry(radius*2,radius*2),mat);
  mesh.castShadow=mesh.receiveShadow=false;
  return {mesh,shine(value:number){
    mesh.visible=value>.002;
    mat.uniforms.strength!.value=value;
  }};
}

// Deterministic trajectories ensure exported video and live playback match.
export function burst(parent:T.Group,accent=0xffce52,count=14){
  const group=pivot(parent);
  const gold=paint(accent),ivory=paint(0xfff6d5);
  const rays=Array.from({length:count},(_,i)=>{
    const shape=i%3===0?carved(star(5,.51),.21,.025):new T.OctahedronGeometry(1);
    const mesh=attach(group,shape,i%3===1?ivory:gold);
    mesh.castShadow=false;
    const a=2.4*i;
    return {mesh,x:Math.cos(a),y:Math.sin(a),z:.4*Math.cos(i*13.4),speed:.45+.5*(i*17%11)/11};
  });
  const halo=flare(group,accent,.85);
  halo.mesh.position.z=.06;
  return (time:number,x:number,y:number,z:number,size=1)=>{
    group.position.set(x,y,z);
    group.visible=time>0 && time<1;
    group.scale.setScalar(size);
    halo.shine(1-ease(time,0,.49));
    rays.forEach(({mesh,x,y,z,speed},i)=>{
      const r=(.11+time*(2-time))*speed;
      const s=.072*(1-time)*ease(time,0,.074);
      mesh.position.set(r*x,r*y-.41*time*time+r*.32,r*z);
      mesh.rotation.set(.34*time,time*1.1,i+time*3);
      if(i%3)mesh.scale.set(.36*s,s*(.7+1.3*(1-time)),s*.41);
      else mesh.scale.setScalar(s);
    });
  };
}

export function dust(parent:T.Group,count=10){
  const root=pivot(parent),clay=surface(0xd5b586),sand=surface(0xe4cba3);
  const flecks=Array.from({length:count},(_,i)=>{
    const node=attach(root,new T.IcosahedronGeometry(1,0),i%2?clay:sand);
    node.castShadow=false;
    return node;
  });
  return (time:number,x:number,z:number,scale=1)=>{
    root.visible=time>0&&time<1;
    root.position.set(x,.004,z);
    root.scale.setScalar(scale);
    flecks.forEach((v,i)=>{
      const p=phase(time,(i%4)*.06,.82+(i%3)*.08);
      const r=.16+(.37+.14*(i%3))*p*(2-p);
      const s=Math.sin(p*Math.PI)*.084*(.75+(i%3)*.24);
      v.position.set(Math.cos(i*2.4)*r,s*.72+.11*p,Math.sin(i*2.4)*r);
      v.rotation.set(i,p,i-p);
      v.scale.set(1.3*s,s,s);
    });
  };
}

export function shockwave(parent:T.Group,color:number){
  const root=pivot(parent,0,.018,0);
  const mat=paint(color);
  mat.transparent=true;mat.depthWrite=false;
  for(let i=0;i<2;i++){
    const ring=attach(root,new T.RingGeometry(.93-i*.17,1-i*.2,48),mat);
    ring.rotation.x=-Math.PI/2;
    ring.castShadow=false;
  }
  return (t:number,radius:number)=>{
    root.visible=t>0 && t<1;
    root.scale.setScalar(.14+radius*t*(2-t));
    mat.opacity=.76*(1-t);
  };
}

export function defeated(target:T.Group,t:number,range:number,height:number,turns:number){
  // Rotate about the centre of mass rather than the bottom of the pedestal.
  // The support radius keeps the rim and the crown above the board on rebound.
  const up=phase(t,0,.68),bounce=phase(t,.68,1);
  const travel=t*(1.28-.28*t);
  const kind=target.userData.type as PieceSymbol;
  const h=pieceHeight[kind];
  const radius=({p:.277,r:.356,b:.32,n:.45,q:.39,k:.39})[kind];
  target.scale.multiplyScalar(1-ease(t,.641,.99));
  const angle=-Math.PI*(turns*up+.5*bounce);
  const mid=.5*h*target.scale.x;
  const clearance=mid*Math.abs(Math.cos(angle))+radius*target.scale.x*Math.abs(Math.sin(angle));
  const path=mix(mid,radius*target.scale.x,up)+height*arc(up);
  const cy=Math.max(path,clearance)+height*.26*arc(bounce);
  target.position.set(travel*range+mid*Math.sin(angle),cy-mid*Math.cos(angle),.11*travel);
  target.rotation.set(0,mix(-.43,4.52,travel),angle,'ZXY');
  target.visible=t<.99;
}
