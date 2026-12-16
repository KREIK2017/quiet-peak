import {duelMs} from '../game/timing';
import * as T from 'three';
import type {PieceSymbol} from 'chess.js';
import {pieceHeight} from './Figures';
import {attach,carved,surface,turn,type Point} from './Carving';
import {pivot,star} from './Regalia';
import {arc,burst,ease,flare,mix,paint,phase,pulse,shockwave,tau,type Performance} from './Stagecraft';

// A relief with two differently lit facets along the vertical ridge.
function skySword(parent:T.Group,white:boolean){
  const blade=pivot(parent);
  const gold=surface(white?0xe99d37:0x9e69ce,.44);
  const inset=surface(white?0x923e13:0x251339,.23);
  const bright=paint(white?0xfffce1:0xefbcff);
  const jewel=paint(white?0x55ffe5:0xff56fa);
  const left=surface(white?0xffefb5:0x5817a0,.18);
  const right=surface(white?0xffbe5b:0x200e47,.26);
  left.emissive.setHex(white?0x9e7b37:0x39086f);
  right.emissive.setHex(white?0x623b08:0x190236);
  const bladeEdge:Point[]=[[0,0],[.117,.274],[.117,.98],[.164,1.067],[.119,1.185],[0,1.21]];
  for(const s of [-1,1]){
    const panel=pivot(blade);
    panel.scale.x=s;
    attach(panel,carved(bladeEdge,.047,.003),s>0?left:right);
    attach(panel,carved([[0,.04],[.108,.277],[.108,.984],[.128,1.018],[.129,.271]],.013,.002),bright,0,0,.026);
    attach(panel,carved([[0,.189],[.039,.323],[.039,.823],[.074,.89],[.018,1],[0,.992]],.006,.002),inset,0,0,.032);
    // Fanned feathers on the crossguard, each separated by a shadow gap.
    for(let i=0;i<3;i++){
      const feather=attach(panel,carved([[.05,0],[.287,.05],[.542,.258],[.479,.081],
        [.276,-.051],[.1,-.108]],.065,.006),i===1?left:gold,0,1.194-i*.057,.007+i*.008);
      feather.scale.x=1-i*.178;
      feather.rotation.z=-i*.147;
    }
  }
  for(const h of [.46,.62,.78]){
    attach(blade,carved([[0,-.061],[.022,0],[0,.061],[-.022,0]],.008,.001),bright,0,h,.04);
  }
  attach(blade,turn([[0,1.18],[.086,1.214],[.057,1.301],[.049,1.53],[.069,1.55],[0,1.58]],10),inset);
  for(let i=0;i<4;i++)attach(blade,new T.TorusGeometry(.051,.012,6,12),gold,0,1.323+i*.059).rotation.x=1.42;
  attach(blade,new T.OctahedronGeometry(.088),jewel,0,1.618).scale.y=1.32;
  attach(blade,carved(star(4,.59),.28,.022),gold,0,1.14,.033).scale.set(.191,.245,.238);
  attach(blade,new T.OctahedronGeometry(.112),jewel,0,1.14,.113).scale.set(.81,1.39,.51);
  const glint=attach(blade,carved(star(4,.185),.014,.002),bright,.081,1.21,.17);
  glint.scale.set(.05,.13,.06);
  return blade;
}

function skySeal(parent:T.Group,white:boolean){
  const halo=pivot(parent);
  const metal=surface(white?0xffcd6b:0x6922b2,.26);
  const fine=paint(white?0xfff7c5:0xd9a5ff);
  const accent=paint(white?0xffae42:0x8e38ff);
  for(const radius of [.385,.514,.557,.801]){
    const band=attach(halo,new T.TorusGeometry(radius,radius===.514?.028:.008,5,64),radius===.514?metal:fine);
    band.castShadow=false;
  }
  for(let i=0;i<16;i++){
    const ray=pivot(halo);
    ray.rotation.z=i*tau/16;
    const plate=attach(ray,carved([[0,.535],[-.054,.672],[0,.785],[.054,.672]],.015,.002),i%2?metal:accent);
    plate.castShadow=false;
    const tip=attach(ray,new T.OctahedronGeometry(.038),fine,0,.673,.018);
    tip.scale.set(.54,1.45,.64);
    if(i%2===0){
      const spike=attach(ray,carved([[0,.767],[.038,.84],[0,1.058],[-.038,.84]],.014,.002),metal);
      spike.castShadow=false;
    }
  }
  return halo;
}

// Sewn in strips so the edging, lining and pleats all follow the same wind.
function train(stage:T.Group,white:boolean){
  const mantle=pivot(stage);
  const cloth=surface(white?0xb53142:0x45146e,.06);
  const piping=surface(white?0xffc15e:0xc9a3ff,.28);
  const silk=surface(white?0xffefd7:0x9e69ce,.12);
  for(const mat of [cloth,piping,silk])mat.side=T.DoubleSide;
  const levels=[0,.075,.137,.233,.43,.58,.74,.88,.92,.968,1];
  const steps=26;
  const vertices=new T.BufferAttribute(new Float32Array(levels.length*(steps+1)*3),3);
  vertices.setUsage(T.DynamicDrawUsage);
  const faces:number[][]=[[],[],[]];
  for(let j=1;j<levels.length;j++)for(let i=0;i<steps;i++){
    const index=i+j*(steps+1);
    const mat=(i===0||i===steps-1||j===2||j===9)?1:(j===1||j===10)?2:0;
    faces[mat]!.push(index-steps-1,index,index+1,index-steps-1,index+1,index-steps);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',vertices);
  geometry.setIndex(faces.flat());
  let first=0;
  for(const [index,list] of faces.entries()){
    geometry.addGroup(first,list.length,index);
    first+=list.length;
  }
  const fabric=new T.Mesh(geometry,[cloth,piping,silk]);
  fabric.frustumCulled=false;fabric.castShadow=true;fabric.receiveShadow=true;
  mantle.add(fabric);
  const clasp=attach(mantle,new T.OctahedronGeometry(.052),piping,0,.481,.21);
  clasp.scale.set(1,1.37,.65);
  attach(mantle,new T.OctahedronGeometry(.032),paint(white?0x45edc5:0xed91ff),0,.481,.242);
  return (queen:T.Group,time:number,open:number)=>{
    mantle.visible=open>.01;
    if(!mantle.visible)return;
    mantle.position.copy(queen.position);
    mantle.rotation.copy(queen.rotation);
    mantle.scale.copy(queen.scale);
    for(let i=0;i<=steps;i++){
      const u=i/steps;
      for(const [j,l] of levels.entries()){
        const depth=l*open;
        const a=mix(.39,1.117,depth);
        const theta=a+u*(tau-2*a);
        const corrugation=.029*Math.sin(7*tau*u+.45*Math.sin(time*8));
        const wind=depth*depth*(.72+.21*Math.sin(time*17-4*depth+5*u));
        const r=.186+.243*depth+corrugation*(.28+depth);
        vertices.setXYZ(i+j*(steps+1),Math.sin(theta)*r-.23*wind,
          .53-.693*depth+wind*.116+.042*Math.sin(3*tau*u-13*time)*depth,
          r*Math.cos(theta)-.301*wind);
      }
    }
    vertices.needsUpdate=true;
    geometry.computeVertexNormals();
  };
}

export function judgement(stage:T.Group,queen:T.Group,victim:T.Group,white:boolean,faceY:number):Performance{
  const crown=pieceHeight[victim.userData.type as PieceSymbol]*victim.scale.y;
  const sword=skySword(stage,white);
  const seal=skySeal(stage,white);
  const robe=train(stage,white);
  const hue=white?0xffc460:0x771bff;
  const core=white?0xfff6d5:0xd690ff;
  const sparks=burst(stage,core,29);
  const wave=shockwave(stage,hue);
  const glow=flare(stage,hue,2.4);
  const gem=flare(sword,core,.87);
  gem.mesh.position.set(0,1.14,.168);
  const flash=flare(stage,core,2.5);
  flash.mesh.position.set(0,.66,.3);
  const light=new T.PointLight(hue,0,4.2,1.6);
  stage.add(light);
  const floor=pivot(stage,0,.012,0);
  floor.rotation.x=-Math.PI/2;
  const gold=paint(core),violet=paint(hue);
  const lines=paint(hue);
  lines.transparent=true;lines.depthWrite=false;
  for(const r of [.44,.56,.59]){
    const ring=attach(floor,new T.TorusGeometry(r,.008,5,44),gold);
    ring.castShadow=false;
  }
  for(let i=0;i<10;i++){
    const mark=pivot(floor);
    mark.rotation.z=i*tau/10;
    attach(mark,carved([[0,.64],[.027,.728],[0,.84],[-.027,.728]],.008,.001),violet).castShadow=false;
  }
  const rays=Array.from({length:11},(_,i)=>{
    const a=2.4*i;
    const width=i%3?.046:.164;
    const ray=attach(stage,carved([[-width,0],[width,0],[.071,4.4],[-.071,4.4]],.002,0),lines,Math.cos(a)*.52,.012,-.2-Math.abs(Math.sin(a))*.32);
    ray.castShadow=false;
    return ray;
  });
  const shards=Array.from({length:38},(_,i)=>{
    const shard=attach(stage,i%4?new T.OctahedronGeometry(.032):carved(star(4,.25),.014,.001),i%3?gold:violet);
    shard.castShadow=false;
    return shard;
  });
  const point=white?'choir':'abyss';
  return {
    duration:duelMs.judgement,sample:.59,
    cues:[[.012,point],[.168,'beam'],[.306,'sigh'],[.435,'chime'],[.594,'draw'],[.637,'swing'],[.69,'thunder'],[.74,'clang'],[.844,'chime']],
    pose(t){
      const rise=ease(t,0,.23)*(1-ease(t,.704,.923));
      const close=ease(t,.131,.276)*(1-ease(t,.356,.526));
      const reveal=ease(t,.36,.549)*(1-ease(t,.745,.94));
      const strike=phase(t,.613,.69);
      const power=ease(t,.04,.235)*(1-ease(t,.758,.972));
      const hit=pulse(t,.705,.806);
      const after=phase(t,.705,1);
      const settle=ease(t,.865,1);
      const charging=pulse(t,.36,.613);

      queen.position.set(-1.04*(1-settle),.29*rise+.036*rise*Math.sin(t*tau*3)+.135*arc(settle),0);
      queen.rotation.set(-.122*rise+.173*hit,.39+.21*rise,.085*rise-.188*hit);
      robe(queen,t,rise);
      queen.userData.mood=t<.18?'alert':t<.48?'brace':t<.77?'alert':t<.816?'wink':'happy';
      victim.userData.mood=t<.09?'idle':t<.18?'wonder':t<.69?'awe':'brace';
      const look=ease(t,.08,.28)*(1-ease(t,.646,.69));
      // The tip meets the actual carving first. Carry its velocity into
      // the dissolve and stop at the board without crossing the model.
      const drop=phase(t,.69,.742);
      const speed=2*(1.446-crown)*.052/(.077*(crown-.026));
      const shrink=ease(drop,0,1)+speed*drop*(1-drop)*(1-drop);
      victim.rotation.set(-.174*look,-.4+.41*look,.016*Math.sin(t*112)*look);
      victim.position.set(0,.033*look,0);
      victim.scale.multiplyScalar(1-shrink);
      victim.visible=t<.742;

      seal.position.set(0,2.216+.12*charging,-.24);
      seal.rotation.set(-.36+.19*reveal,0,.46*t+1.06*strike);
      seal.scale.setScalar(ease(t,.297,.475)*(1-ease(t,.698,.844)));
      sword.position.set(0,mix(1.446+.213*charging,crown,strike*strike)-(crown-.026)*shrink,-.009);
      sword.rotation.y=.18-.57*charging+.23*strike;
      sword.scale.setScalar(ease(t,.387,.553)*(1-ease(t,.797,.91)));
      sword.visible=t>.387&&t<.91;
      floor.rotation.z=t*1.65;
      floor.scale.setScalar(power+.26*hit);
      glow.mesh.position.set(0,2.11,-.39);
      glow.shine(reveal*.96);
      flash.shine(hit);
      gem.shine(reveal);
      light.position.set(-.13,1.52+.58*reveal-.63*hit,.39);
      light.intensity=power*(white?1.06:1.88)+hit*4;
      lines.opacity=(.062+.15*hit)*power;
      rays.forEach((v,i)=>{v.rotation.z=.074*Math.sin(i+t*2)*(1-strike)});
      shards.forEach((v,i)=>{
        const float=(t*.83+i*.67)%1;
        const a=i*2.39+t*2.38;
        const radius=.37+.069*(i%7)+after*1.64;
        v.position.set(Math.sin(a)*radius,mix(float*2.35,.2+after*(2.5+1.2*Math.sin(i)),ease(t,.703,.8)),Math.cos(a)*radius);
        v.rotation.set(t*2+i,0,t*3+i);
        const size=power*(.35+.66*Math.sin(Math.PI*float))*(i%4?1:.061);
        v.scale.set(size,size*(1.7+after),size);
      });
      sparks(phase(t,.703,.9),0,.46,.16,1.65);
      wave(phase(t,.708,.91),1.84);
      const shake=.049*Math.sin(after*51)*hit;
      // Track the eyes, then pull up to reveal the entire halo and sword.
      return {
        x:mix(-.48+.274*reveal+.47*settle,0,close),
        y:mix(.746+.808*reveal,faceY+.137,close)+shake,
        width:mix(2.62+.77*reveal,1.26,close),
        height:mix(2.06+1.79*reveal,1.14,close),
        pan:-.19+.23*look+.28*reveal+.14*after,
        tilt:.268-.299*close-.15*reveal+.08*after
      };
    }
  };
}
