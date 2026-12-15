import * as T from 'three';
import type {Signature} from '../game/episodes';
import {release} from './Carving';
import {buildDuel,hasHandRig} from './Duels';
import {shortTurn} from './Gallop';
import {pivot} from './Regalia';
import {ease,type Shot} from './Stagecraft';

const up=new T.Vector3(0,1,0);
function heading(model:T.Group){
  const forward=new T.Vector3(0,0,1).applyQuaternion(model.quaternion);
  return Math.atan2(forward.x,forward.z);
}

// Work in a horizontal plane along the move. Choose the most open side
// without crossing through the board as the camera tracks in.
export function directDuel(kind:Signature,white:boolean,attacker:T.Group,victim:T.Group,
  cast:Iterable<T.Group>,effects:T.Group,camera:T.PerspectiveCamera,cinema:boolean,continues=false){
  const root=attacker.parent!;
  const frame=pivot(effects);
  frame.position.copy(victim.position).setY(.11);
  const forward=frame.position.clone().sub(attacker.position).setY(0).normalize();
  const front=forward.clone().cross(up);
  const view=camera.position.clone().sub(frame.position).setY(0).normalize();
  // Show the right-hand gesture from the open side of the body for either team.
  const sign=hasHandRig(kind)||front.dot(view)<0?-1:1;
  front.multiplyScalar(sign);
  frame.rotation.y=Math.atan2(front.x,front.z);
  const stage=pivot(frame);
  frame.updateWorldMatrix(true,false);
  const audience:Array<{model:T.Group;y:number;mood:string|null;inside:boolean;yaw:number;look:number;delay:number}>=[];
  for(const model of cast){
    if(model===attacker||model===victim)continue;
    const pos=frame.worldToLocal(model.position.clone());
    const x=pos.x*sign;
    const inside=x>(kind==='gallop'?-2.91:-1.85)&&x<2.45&&pos.z>-.48&&pos.z<3.31;
    if(inside||pos.length()<3.54)audience.push({
      model,inside,mood:model.userData.mood,y:model.position.y,yaw:model.rotation.y,
      look:Math.atan2(frame.position.x-model.position.x,frame.position.z-model.position.z),
      delay:(Math.abs(x)*.025+Math.abs(pos.z)*.015)% .13
    });
  }

  frame.attach(attacker);
  frame.attach(victim);
  const actorYaw=heading(attacker),victimYaw=heading(victim);
  const origin=attacker.position.clone(),base=victim.position.clone();
  const act=buildDuel(kind,attacker,victim,stage,white,sign,continues);
  const center=new T.Vector3(),arm=new T.Vector3();
  const aim=(shot:Shot)=>{
    center.set(shot.x,shot.y,0).applyQuaternion(frame.quaternion).add(frame.position);
    const span=Math.max(shot.height,shot.width/camera.aspect);
    const distance=span/(2*Math.tan(camera.fov*Math.PI/360));
    arm.set(shot.pan,shot.tilt,1).setLength(distance).applyQuaternion(frame.quaternion);
    return {center,arm};
  };
  const lighting=new T.PointLight(white?0xffdbac:0xc2d5ff,0,4.6,1.8);
  lighting.position.set(-.6*sign,1.65,1.66);frame.add(lighting);

  function spectators(amount:number){
    lighting.intensity=.68*amount;
    for(const {model,y,mood,inside,look,yaw} of audience){
      if(inside){
        model.position.y=y-1.6*amount;
        model.visible=amount<.999;
      }
      model.rotation.y=shortTurn(yaw,look,amount);
      model.userData.mood=amount>.5?'alert':mood;
    }
  }

  const start=aim(act.pose(0));
  const destination=attacker.position.clone();
  const angleA=attacker.rotation.y,angleV=victim.rotation.y;
  const travel=destination.distanceTo(origin);
  function enter(t:number){
    const u=ease(t,0,.98);
    spectators(ease(t,.15,.87));
    attacker.position.lerpVectors(origin,destination,u);
    attacker.position.y+=Math.min(.29,travel*.16)*Math.abs(Math.sin(u*Math.PI));
    attacker.rotation.y=shortTurn(actorYaw,angleA,u);
    victim.position.lerpVectors(base,new T.Vector3(),u);
    victim.rotation.y=shortTurn(victimYaw,angleV,u);
  }
  enter(0);
  const impactCue=kind==='shield'?'bonk':kind==='slap'?'slap':undefined;
  const hit=act.cues.find(([,cue])=>cue===impactCue)?.[0]??
    ({whistle:.24,charge:.523,gallop:.651,judgement:.711,shield:.529,slap:.5})[kind];
  function pose(t:number){
    const shot=act.pose(t);
    for(const {model,delay,inside} of audience){
      if(inside)continue;
      const u=t-delay;
      const airborne=kind==='judgement'||kind==='gallop';
      model.userData.mood=u>hit+.205?'wink':u>hit?'shock':
        airborne&&u>.207?'awe':u>.09?'alert':'idle';
    }
    const {center,arm}=aim(shot);
    camera.position.copy(center).add(arm);
    camera.lookAt(center);
    return {center,arm};
  }

  let detached=false;
  function detach(keepVictim=false){
    if(detached)return;
    detached=true;
    act.dispose?.();
    root.attach(attacker);
    if(keepVictim)root.attach(victim);
    else victim.removeFromParent();
    release(frame);
  }

  function finish(){
    detach();
    spectators(0);
  }
  return {act,start,enter,pose,detach,finish,heading:()=>heading(attacker),
    returnView(t:number){
      if(!cinema)spectators(1-ease(t,.18,.84));
    }};
}

