import * as T from 'three';
import {attach,loft,surface,turn} from './Carving';
import {pivot} from './Regalia';

// The sleeve and the glove grow out of the same shoulder space. Both bones
// keep their lengths, even as the arm unfolds or disappears behind the body.
export function makeArm(stage:T.Group,white:boolean,royal:boolean){
  const rig=pivot(stage),upper=pivot(rig),lower=pivot(rig),hand=pivot(rig);
  rig.name='arm';upper.name='shoulder';lower.name='elbow';hand.name='hand';
  const base=royal?.289:.225,fore=royal?.312:.232;
  const width=royal?1:.81;
  const wool=surface(white?(royal?0xa82d40:0x155651):(royal?0x522982:0x622340));
  const velvet=surface(white?(royal?0x701626:0x0b413f):(royal?0x371b5d:0x48152d));
  const gold=surface(white||royal?0xf9b450:0xc2dcff,.36);
  const silk=surface(white?0xffefd3:0xc4d6ef);
  const jewel=surface(white?0x0b947e:0xa071d9,.25);
  // A puffed shoulder, fitted sleeve and flared cuff. The cuff follows the
  // forearm, freeing the palm to turn without opening a gap at the wrist.
  const puff=attach(upper,loft([
    [-.073,0,0,0],[-.05,.081,.081,0],[.027,.118,.118,0],
    [.09,.105,.105,0],[.13,.089,.089,0],[.142,.072,.072,0]
  ],16,.135),wool);
  puff.scale.setScalar(width);
  const bands=(part:T.Group,y:number,r:number)=>{
    attach(part,turn([[r-.007,y-.011],[r,y-.006],[r,y+.006],[r-.006,y+.01]],12),gold);
  };
  bands(upper,.12*width,.098*width);
  attach(upper,turn([[.091*width,.085*width],[.076*width,base*.69],[.068*width,base]],12),velvet);
  attach(lower,new T.SphereGeometry(.078*width,12,8),velvet);
  attach(lower,turn([[.07*width,0],[.087*width,.05],[.076*width,fore*.67],[.057*width,fore]],12),wool);
  attach(lower,turn([[.075*width,fore-.145*width],[.099*width,fore-.134*width],
    [.091*width,fore-.053*width],[.072*width,fore-.025*width],[.058*width,fore]],12),velvet);
  for(const [dy,r] of [[.13,.102],[.05,.093]] as const)bands(lower,fore-dy*width,r*width);
  if(royal)attach(lower,new T.OctahedronGeometry(.035),jewel,0,fore-.09,.093);
  attach(lower,new T.SphereGeometry(.062*width,10,7),silk,0,fore);
  const dir=new T.Vector3(),pole=new T.Vector3(),axis=new T.Vector3(0,1,0),temp=new T.Vector3();
  const shoulder=new T.Vector3();
  function reach(actor:T.Group,amount:number){
    rig.visible=amount>.001;
    if(!rig.visible)return;
    shoulder.set(.081,royal?.562:.361,royal?.114:.09)
      .multiply(actor.scale).applyQuaternion(actor.quaternion).add(actor.position);
    rig.position.lerpVectors(actor.position,shoulder,amount);
    rig.position.y=shoulder.y;
    rig.scale.setScalar(amount);
    // Convert the choreographed point to a shoulder-relative wrist target.
    dir.subVectors(hand.position,shoulder);
    const length=T.MathUtils.clamp(dir.length(),.094,base+fore-.003);
    dir.normalize();
    hand.position.copy(dir).multiplyScalar(length);
    const along=(length*length+base*base-fore*fore)/(2*length);
    const bend=Math.sqrt(Math.max(0,base*base-along*along));
    pole.set(-.26,-1,.62);
    pole.addScaledVector(dir,-pole.dot(dir)).normalize();
    lower.position.copy(dir).multiplyScalar(along).addScaledVector(pole,bend);
    upper.quaternion.setFromUnitVectors(axis,temp.copy(lower.position).normalize());
    lower.quaternion.setFromUnitVectors(axis,temp.subVectors(hand.position,lower.position).normalize());
  }
  return {hand,silk,reach};
}

// One continuous surface per finger, with a round tip and a curved palm.
export function royalGlove(hand:T.Group,silk:T.Material){
  attach(hand,loft([[-.05,0,0,0],[-.022,.069,.056,0],[.043,.114,.068,0],
    [.105,.147,.069,0],[.156,.146,.058,0],[.19,.12,.038,0],[.2,0,0,0]],14),silk);
  const fingers=[.179,.205,.191,.15].map((length,i)=>{
    const finger=pivot(hand,(i-1.5)*.069,.145,0);
    const r=i===3?.035:.038;
    const mesh=attach(finger,loft([[-.035,r*.7,r*.78,0],[.018,r*1.07,r*1.12,0],
      [length*.52,r,r,.009],[length*.78,r*.94,r*.95,.019],
      [length-.012,r*.76,r*.81,.026],[length+.003,r*.48,r*.49,.03],[length+.007,0,0,.03]],10),silk);
    mesh.scale.z=1.025;
    return finger;
  });
  const thumb=pivot(hand,-.093,.055,.016);
  attach(thumb,loft([[-.038,.021,.022,0],[.022,.057,.058,.007],[.079,.042,.046,.017],
    [.121,.038,.038,.033],[.14,.026,.026,.044],[.149,0,0,.049]],10),silk);
  return (curl:number)=>{
    fingers.forEach((finger,i)=>{
      finger.rotation.z=(1.5-i)*.134*(1-curl);
      finger.rotation.x=.021+(.84+i*.178)*curl;
    });
    thumb.rotation.z=1.055-.48*curl;
    thumb.rotation.x=.24+.69*curl;
  };
}

export function pawnGlove(hand:T.Group,silk:T.Material){
  const palm=attach(hand,loft([[-.104,0,0,0],[-.087,.059,.055,0],
    [-.057,.079,.075,0],[.049,.079,.074,0],[.085,.06,.053,0],[.096,0,0,0]],12),silk,-.046);
  palm.rotation.z=.074;
  for(let i=0;i<4;i++){
    const finger=attach(hand,loft([[-.065,0,0,0],[-.052,.022,.025,0],
      [-.011,.025,.033,.005],[.026,.025,.03,0],[.054,.024,.024,-.027],
      [.069,.017,.02,-.054],[.071,0,0,-.074]],9),silk,.009,.067-i*.044,.057);
    finger.rotation.z=-Math.PI*.5+.053;
    finger.scale.y=1-i*.045;
  }
  const thumb=attach(hand,loft([[-.036,0,0,0],[.007,.036,.032,0],[.07,.032,.035,.01],
    [.104,.028,.026,.007],[.119,0,0,.004]],10),silk,-.079,.066,.059);
  thumb.rotation.z=-1.98;
}

