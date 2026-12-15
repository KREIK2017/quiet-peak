import * as T from 'three';
import {attach,loft,release,surface,turn} from './Carving';
import {pivot} from './Regalia';

// The sleeve and the glove grow out of the same shoulder space. Both bones
// keep their lengths, even as the arm unfolds or disappears behind the body.
export function makeArm(actor:T.Group,white:boolean,role:'king'|'pawn'|'guard'){
  const royal=role==='king',left=role==='guard';
  const rig=pivot(actor),upper=pivot(rig),lower=pivot(rig),hand=pivot(rig);
  rig.name=left?'left-arm':'right-arm';
  upper.name='shoulder';lower.name='elbow';hand.name=left?'left-hand':'right-hand';
  rig.position.set((left?1:-1)*(royal?.155:.127),royal?.56:.35,royal?.053:.046);
  const base=royal?.329:left?.163:.249,fore=royal?.349:left?.171:.273;
  const width=royal?1:left?.69:.81;
  const wool=surface(white?(royal?0xa82d40:0x155651):(royal?0x522982:0x622340));
  const velvet=surface(white?(royal?0x701626:0x0b413f):(royal?0x371b5d:0x48152d));
  const gold=surface(white||royal?0xf9b450:0xc2dcff,.36);
  const silk=surface(white?0xffefd3:0xc4d6ef);
  const jewel=surface(white?0x0b947e:0xa071d9,.25);
  if(royal){
    // The epaulette stays against the torso even while the upper arm rotates.
    attach(rig,loft([[-.068,.068,.071,0],[-.016,.121,.121,0],[.033,.127,.123,0],
      [.077,.103,.105,0],[.095,.056,.076,0],[.099,0,0,0]],12),wool);
    attach(rig,loft([[.019,.13,.129,0],[.032,.134,.131,0],[.044,.125,.124,0]],12),gold);
    attach(rig,new T.OctahedronGeometry(.034),gold,-.045,.012,.124).scale.set(.81,1.22,.43);
  }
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
  const inverse=new T.Quaternion(),twist=new T.Quaternion();
  const fingers=new T.Vector3();
  function reach(amount:number,lowerElbow=0){
    rig.visible=amount>.001;
    if(!rig.visible)return;
    rig.scale.setScalar(amount);
    // Both shoulders are permanent points in the actor's own coordinate system.
    // The guard is posed locally. Convert the moving right wrist from scene space.
    if(!left){
      inverse.copy(actor.quaternion).invert();
      hand.position.sub(actor.position).applyQuaternion(inverse).divide(actor.scale);
      hand.quaternion.premultiply(inverse);
    }
    dir.subVectors(hand.position,rig.position);
    const length=T.MathUtils.clamp(dir.length(),.094,base+fore-.003);
    dir.normalize();
    hand.position.copy(dir).multiplyScalar(length);
    const along=(length*length+base*base-fore*fore)/(2*length);
    const bend=Math.sqrt(Math.max(0,base*base-along*along));
    if(left)pole.set(.87,-1,-.08);
    else if(royal)pole.set(-.83,-1,-.14);
    else pole.set(-.74,-.16-1.11*lowerElbow,-1.34+1.13*lowerElbow);
    pole.addScaledVector(dir,-pole.dot(dir)).normalize();
    lower.position.copy(dir).multiplyScalar(along).addScaledVector(pole,bend);
    upper.quaternion.setFromUnitVectors(axis,temp.copy(lower.position).normalize());
    lower.quaternion.setFromUnitVectors(axis,temp.subVectors(hand.position,lower.position).normalize());
    if(royal){
      // Gradually follow the forearm at the ends of the arc, retaining the
      // authored twist of the palm. A hard angle stop would cause a wrist pop.
      fingers.copy(axis).applyQuaternion(hand.quaternion);
      const angle=fingers.angleTo(temp);
      const extra=Math.max(0,angle-.51);
      if(extra>0){
        const weight=extra*extra/((extra+.2)*angle);
        twist.setFromUnitVectors(fingers,temp).slerp(identity,1-weight);
        hand.quaternion.premultiply(twist);
      }
    }
  }
  return {hand,silk,reach,dispose:()=>release(rig)};
}
const identity=new T.Quaternion();

// Keep the shield in the left fist for the whole performance, including
// the guard, recoil and walk. Return it to the idle model before pooling.
export function shieldArm(actor:T.Group,white:boolean){
  const plate=actor.getObjectByName('shield')!;
  const rest=plate.position.clone(),orientation=plate.rotation.clone();
  const {hand,silk,reach,dispose}=makeArm(actor,white,'guard');
  attach(hand,loft([[-.074,0,0,0],[-.059,.054,.047,0],[.04,.061,.055,0],
    [.065,.039,.037,0],[.071,0,0,0]],10),silk);
  hand.add(plate);
  plate.position.set(0,0,.089);
  plate.rotation.set(0,0,0);
  const offset=new T.Vector3();
  return {
    pose(cover:number,brace:number,recoil:number){
      hand.rotation.set(orientation.x+.198*cover,orientation.y-.42*cover+.084*brace,
        orientation.z+.157*cover-.096*recoil);
      hand.position.copy(rest);
      hand.position.x+=.107*brace-.092*cover;
      hand.position.y+=.157*cover+.043*brace-.037*recoil;
      hand.position.z+=.161*cover+.058*brace;
      hand.position.sub(offset.copy(plate.position).applyQuaternion(hand.quaternion));
      reach(1);
    },
    dispose(){
      actor.add(plate);
      plate.position.copy(rest);
      plate.rotation.copy(orientation);
      dispose();
    }
  };
}

// One continuous surface per finger, with a round tip and a curved palm.
export function royalGlove(hand:T.Group,silk:T.Material){
  attach(hand,loft([[-.05,0,0,0],[-.022,.069,.056,0],[.043,.114,.068,0],
    [.105,.147,.069,0],[.156,.146,.058,0],[.19,.12,.038,0],[.2,0,0,0]],14),silk);
  const fingers=[.15,.191,.205,.179].map((length,i)=>{
    const finger=pivot(hand,(i-1.5)*.069,.145,0);
    const r=i===0?.035:.038;
    const mesh=attach(finger,loft([[-.035,r*.7,r*.78,0],[.018,r*1.07,r*1.12,0],
      [length*.52,r,r,.009],[length*.78,r*.94,r*.95,.019],
      [length-.012,r*.76,r*.81,.026],[length+.003,r*.48,r*.49,.03],[length+.007,0,0,.03]],10),silk);
    mesh.scale.z=1.025;
    return finger;
  });
  const thumb=pivot(hand,.093,.055,.016);
  thumb.name='right-thumb';
  attach(thumb,loft([[-.038,.021,.022,0],[.022,.057,.058,.007],[.079,.042,.046,.017],
    [.121,.038,.038,.033],[.14,.026,.026,.044],[.149,0,0,.049]],10),silk);
  return (curl:number)=>{
    fingers.forEach((finger,i)=>{
      finger.rotation.z=(1.5-i)*.134*(1-curl);
      finger.rotation.x=.021+(1.374-i*.178)*curl;
    });
    thumb.rotation.z=-1.055+.48*curl;
    thumb.rotation.x=.24+.69*curl;
  };
}

export function pawnGlove(hand:T.Group,silk:T.Material){
  const palm=attach(hand,loft([[-.104,0,0,0],[-.087,.059,.055,0],
    [-.057,.079,.075,0],[.049,.079,.074,0],[.085,.06,.053,0],[.096,0,0,0]],12),silk,.046);
  palm.rotation.z=-.074;
  for(let i=0;i<4;i++){
    const finger=attach(hand,loft([[-.065,0,0,0],[-.052,.022,.025,0],
      [-.011,.025,.033,.005],[.026,.025,.03,0],[.054,.024,.024,-.027],
      [.069,.017,.02,-.054],[.071,0,0,-.074]],9),silk,-.009,.067-i*.044,.057);
    finger.rotation.z=Math.PI*.5-.053;
    finger.scale.y=1-i*.045;
  }
  const thumb=attach(hand,loft([[-.036,0,0,0],[.007,.036,.032,0],[.07,.032,.035,.01],
    [.104,.028,.026,.007],[.119,0,0,.004]],10),silk,.079,.066,.059);
  thumb.name='right-thumb';
  thumb.rotation.z=1.98;
}

