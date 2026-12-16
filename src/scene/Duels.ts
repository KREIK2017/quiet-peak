import {cutAt,duelMs} from '../game/timing';
import * as T from 'three';
import type {PieceSymbol} from 'chess.js';
import type {Signature} from '../game/episodes';
import {attach,carved,surface,turn} from './Carving';
import {facePoint,faceRadius,pieceHeight} from './Figures';
import {mountKnight} from './Gallop';
import {judgement} from './Judgement';
import {boots,bullCrest,pivot,star} from './Regalia';
import {makeArm,pawnGlove,royalGlove,shieldArm} from './Hands';
import {arc,burst,defeated,dust,ease,mix,paint,phase,pulse,shockwave,tau,type Performance} from './Stagecraft';

type Cast={stage:T.Group;actor:T.Group;target:T.Group;white:boolean;face:number;continues:boolean};
export const hasHandRig=(kind:Signature)=>kind==='shield'||kind==='slap';

// ZXY tilt rocks a piece on the lip of its base, keeping it above the board.
function rock(actor:T.Group,radius:number){
  const {x,z}=actor.rotation;
  const tilt=Math.hypot(Math.sin(x),Math.cos(x)*Math.sin(z));
  actor.position.y=Math.max(actor.position.y,.91*actor.scale.y*radius*tilt);
}

function shieldBash({stage,actor,target,white,continues}:Cast):Performance{
  const guard=shieldArm(actor,white);
  const {hand,silk,reach,dispose}=makeArm(actor,white,'pawn');
  pawnGlove(hand,silk);
  const wood=surface(white?0x9e461c:0x432647),band=surface(white?0xffbe53:0xa8c2ee,.3);
  const trim=surface(white?0x602513:0x1e1833);
  attach(hand,turn([[0,-.139],[.053,-.122],[.047,-.075],[.04,.094],[.088,.416],[.104,.539],[.097,.589],[.054,.63],[0,.636]],10),wood);
  for(const [y,r] of [[-.102,.051],[.087,.047],[.471,.102],[.565,.107]] as const){
    attach(hand,turn([[r-.007,y-.021],[r,y-.012],[r,y+.01],[r-.006,y+.016]],10),y>.44?band:trim);
  }
  const glint=attach(hand,carved(star(4,.25),.01,.003),paint(0xffe6a3),0,.511,.11);
  const impact=burst(stage),puff=dust(stage),rebound=dust(stage,6);
  const height=pieceHeight[target.userData.type as PieceSymbol]*target.scale.y;
  return {duration:duelMs.shield,sample:.394,cues:[[.077,'step'],[.139,'clang'],[.293,'draw'],[.44,'swing'],[.529,'bonk'],[.644,'pop'],[.836,'step'],[.875,'step'],[.996,'step']],
    pose(t){
      const cover=ease(t,0,.147)*(1-ease(t,.218,.36)),wind=ease(t,.217,.364)*(1-ease(t,.416,.504));
      const swing=ease(t,.432,.552),recoil=pulse(t,.528,.646);
      const bash=ease(t,.405,.53)*(1-ease(t,.566,.713));
      const march=continues?0:ease(t,.748,1),feet=continues?0:2*phase(t,.748,1);
      const show=ease(t,.183,.309)*(1-ease(t,.667,.772));
      const vanish=phase(t,.637,.929);
      const squash=ease(t,.528,.582)*(1-ease(t,.604,.662));
      const airborne=arc(phase(t,.36,.704))*(.178+.963*(height-.763));
      actor.position.set((1.02+.071*wind-.116*bash)*(1-march),airborne+.022*cover+.117*Math.abs(Math.sin(feet*Math.PI)),0);
      actor.rotation.set(-.072*wind,-.37+.245*cover+.161*wind-.215*bash,-.063*wind+.065*bash-.047*recoil);
      rock(actor,.267);
      actor.userData.mood=t<.157?'brace':t<.53?'alert':t<.667?'shock':'happy';
      guard.pose(cover,show,recoil);
      const lift=ease(t,.205,.367)*(1-ease(t,.614,.733));
      const extend=ease(t,.419,.516)*(1-ease(t,.548,.629));
      const contact=ease(t,.458,.528)*(1-ease(t,.557,.614));
      const raise=actor.position.y+.301+.266*lift;
      // Rebound and tuck the fist back before the squash is released.
      hand.position.set(mix(actor.position.x-.375-.042*lift+.043*wind,.504,extend)+.054*recoil,
        mix(raise,height-.096,contact)-.121*squash+.067*recoil,.109-.208*wind-.058*extend+.165*recoil);
      hand.rotation.set(-.077*wind,-.049,.294-.835*wind+1.013*swing-1.298*ease(t,.557,.63)+.254*ease(t,.645,.752));
      reach(show,ease(t,.486,.528)*(1-ease(t,.556,.617)));
      glint.scale.setScalar(.061*pulse(t,.278,.44));
      target.userData.mood=t<.176?'idle':t<.469?'awe':t<.64?'brace':'shock';
      target.scale.y*=1-.646*squash;
      target.scale.x*=1+.34*squash;
      target.rotation.x=-.14*pulse(t,.214,.505);
      if(!continues&&t>=.637)defeated(target,vanish,1.246,.795,1.5);
      impact(phase(t,.529,.711),-.087,height,.18,.81);
      puff(phase(t,.545,.748),0,0,.8);
      rebound(phase(t,.834,.955),1.02,0,.437);
      const follow=continues?0:ease(t,.557,.77)*(1-ease(t,.821,.985));
      return {x:-.5+.38*follow+.5*march,y:.668+.122*wind+.296*follow+.526*airborne-.034*pulse(t,.537,.58),
        width:2.38+1.07*follow,height:1.868+.79*follow+.69*airborne,pan:.122-.246*swing,tilt:.216+.081*recoil};
    },
    dispose(){guard.dispose();dispose()}
  };
}

function royalSlap({stage,actor,target,white,face,continues}:Cast):Performance{
  const {hand:wrist,silk,reach,dispose}=makeArm(actor,white,'king');
  const fold=royalGlove(wrist,silk);
  const impact=burst(stage,0xffbb4e,18);
  const dizziness=pivot(stage);
  const bright=paint(0xffd25c);
  for(let i=0;i<5;i++){
    const a=tau*i/5;
    const spark=attach(dizziness,carved(star(5),.09,.009),bright,.288*Math.cos(a),.046*Math.sin(2*a),.288*Math.sin(a));
    spark.scale.setScalar(.066);
  }
  const opponent=target.userData.type as PieceSymbol;
  const crownY=pieceHeight[opponent]*target.scale.y+.091;
  const cheek=faceRadius[opponent]*target.scale.x;
  // The knight's long head puts its cheek forward of the base centre.
  const wristAtContact=cheek+(opponent==='n'?.263:.287);
  return {duration:duelMs.slap,sample:.348,cues:[[.107,'draw'],[.297,'check'],[.438,'swing'],[.5,'slap'],[.607,'chime'],[.728,'fall'],[.99,'step']],
    pose(t){
      const lift=ease(t,.03,.184),back=pulse(t,.202,.481),flick=ease(t,.441,.52);
      const open=lift*(1-ease(t,.728,.828)),spin=phase(t,.509,.769);
      const after=continues?0:phase(t,.756,.905),stroll=continues?0:ease(t,.804,1);
      const motion=ease(t,.396,.506)*(1-ease(t,.534,.692));
      const snap=pulse(t,.5,.572);
      actor.position.set((1.026+.058*back-.164*motion)*(1-stroll),.127*arc(stroll),0);
      actor.rotation.set(-.09*pulse(t,0,.3),-.388+.264*back-.385*motion,-.072*back+.126*motion);
      rock(actor,.38);
      actor.userData.mood=t<.539?'alert':t<.606?'wink':'happy';
      const retreat=ease(t,.528,.707);
      const pass=pulse(t,.502,.626);
      const reachOut=ease(t,.409,.514)*(1-retreat);
      const suspended=.394+.091*lift+.185*back-.138*retreat;
      // The elbow opens first. Sweep the palm across the cheek and let
      // the fingers follow through past the contact plane, then pull back.
      const sweep=ease(t,.457,.566);
      const arcBack=.063*pulse(t,.403,.508);
      wrist.position.set(mix(actor.position.x-.456-.051*lift+.084*retreat,wristAtContact,reachOut)+arcBack+.037*pass,
        mix(suspended,face-.073,motion)-.054*pass,.094-.226*back-.316*motion+.486*sweep*(1-retreat));
      const roll=ease(t,.486,.573);
      wrist.rotation.set(.186-.195*pass,.331-.271*back-.55*flick+1.24*roll-.284*retreat,
        .334-.123*back+.728*flick+.156*pass-.337*retreat,'YXZ');
      fold(.72*(1-lift)+.082*back+.122*pass+.425*retreat);
      reach(open);
      target.userData.mood=t<.168?'idle':t<.489?'awe':t<.547?'brace':'shock';
      target.rotation.x=-.146*pulse(t,.124,.508);
      target.rotation.z=-.233*snap+.123*Math.sin(28*spin)*Math.sin(Math.PI*spin);
      const whirl=1-Math.pow(1-Math.pow(spin,1.54),2.8);
      target.rotation.y=-.431+tau*2*whirl+tau*after;
      const push=.265*ease(t,.502,.557)*(continues?1-ease(t,.611,.769):1);
      target.position.set(push+.805*after,.249*arc(spin)+.19*arc(after),0);
      target.scale.multiplyScalar(1-ease(after,0,1));
      target.visible=after<1;
      dizziness.position.copy(target.position);
      dizziness.position.y+=crownY;
      dizziness.rotation.y=spin*tau;
      dizziness.scale.setScalar(ease(t,.538,.609)*(1-ease(t,.762,.841)));
      impact(phase(t,.5,.64),-cheek,face,.156,.75);
      const spread=ease(t,.47,.628)*(1-ease(t,.828,.973));
      return {x:-.494+.286*ease(t,.436,.671)+.208*stroll,y:.705+.128*spread-.029*snap,
        width:2.387+.551*spread,height:1.936+.34*spread,pan:-.082+.223*lift-.24*flick,tilt:.166+.145*spin};
    },dispose};
}

function whistleChase({stage,actor,target,white}:Cast):Performance{
  const lanyard=actor.getObjectByName('lanyard')!;
  const prop=actor.getObjectByName('whistle')!;
  const brass=paint(0xffce44),ivory=paint(0xfff9cd);
  const waves=[0,1,2,3].map(i=>{
    const mesh=attach(stage,new T.TorusGeometry(.144,.012,6,16,1.94),i%2?ivory:brass);
    mesh.rotation.z=-.97;mesh.castShadow=false;return mesh;
  });
  const puff=dust(stage),second=dust(stage);
  const chase=boots(stage,white),flee=boots(stage,!white);
  return {duration:duelMs.whistle,sample:.287,cues:[[.138,'cuffs'],[.211,'referee'],[.34,'referee'],[.47,'pop'],[.54,'step'],[.588,'step'],[.65,'step'],[.72,'step'],[.788,'step'],[.852,'step'],[.976,'step']],
    pose(t){
      const ready=ease(t,.02,.187)*(1-ease(t,.398,.531));
      const blow=pulse(t,.21,.31)+pulse(t,.339,.451);
      const run=phase(t,.487,.884),walk=phase(t,.456,.984);
      const pace=walk*4;
      const travel=run*run*2.1;
      const hop=arc(phase(t,.329,.487));
      const walkIn=ease(t,.408,.483)*(1-ease(t,.901,.993));
      const x=-1.041*(1-walk)+.039*blow;
      const height=chase(walkIn,x,0,pace,.263,1.39);
      actor.position.set(x,height+.021*blow,0);
      actor.rotation.set(-.084*ready+.185*blow,.449+.155*blow+.277*walk,-.062*Math.sin(pace*Math.PI));
      actor.userData.mood=t<.199?'alert':t<.414?'brace':t<.779?'alert':t<.848?'wink':'happy';
      lanyard.position.set(0,.42+.153*ready,.165+.072*ready);
      lanyard.rotation.z=.087*Math.sin(pace*Math.PI);
      prop.rotation.x=.48-.997*ready;
      prop.scale.setScalar(1+.377*ready);
      target.userData.mood=t<.18?'idle':t<.368?'shock':t<.48?'awe':'check';
      const tiny=1-ease(run,.718,1);
      const foot=flee(ease(t,.425,.488)*tiny,travel-.062*hop,0,run*7,.6*run,1.55,.316*hop);
      target.position.set(travel-.062*hop,.316*hop+foot,0);
      target.rotation.set(-.163*hop,-.419+2.104*ease(t,.396,.532)-1.748*pulse(t,.561,.726),
        .144*hop-.198*ease(run,0,.297)+.075*Math.sin(run*Math.PI*7));
      target.scale.multiplyScalar(tiny);
      target.visible=run<1;
      waves.forEach((v,i)=>{
        const a=.205+Math.floor(i/2)*.128+(i%2)*.038;
        const w=phase(t,a,a+.153);
        v.position.set(-.766+.488*w,.477+.056*w,.219);
        v.scale.setScalar(.12+1.17*Math.sin(w*Math.PI));
        v.visible=w>0&&w<1;
      });
      puff(phase(t,.476,.659),0,0,.596);
      second(phase(t,.669,.864),.51,.01,.546);
      const follow=ease(t,.527,.816)*(1-ease(t,.819,1));
      return {x:-.518+.52*walk+.667*follow,
        y:.654-.043*ready+.063*hop+.076*walkIn,width:2.443+.52*follow,height:1.891+.268*hop,
        pan:.138-.257*walk,tilt:.185+.11*walk};
    },
    dispose(){
      lanyard.position.set(0,.42,.165);lanyard.rotation.z=0;
      prop.rotation.x=.48;prop.scale.setScalar(1);
    }
  };
}

function bullRush({stage,actor,target,white,face}:Cast):Performance{
  const crest=bullCrest(stage,white);
  const puff=dust(stage),impact=burst(stage),skid=dust(stage),rebound=dust(stage,7);
  const steam=Array.from({length:10},()=>{
    const smoke=paint(0xffefd9);
    smoke.transparent=true;smoke.depthWrite=false;
    const mesh=attach(stage,new T.IcosahedronGeometry(.052,0),smoke);
    mesh.castShadow=false;return {mesh,smoke};
  });
  return {duration:duelMs.charge,sample:.373,cues:[[.048,'clang'],[.16,'step'],[.219,'snort'],[.26,'step'],[.364,'step'],[.435,'swing'],[.523,'slam'],[.55,'bonk'],[.808,'step'],[.926,'step']],
    pose(t){
      const draw=ease(t,0,.147)*(1-ease(t,.719,.901));
      const wind=ease(t,.038,.238)*(1-ease(t,.4,.52));
      const rush=phase(t,.373,.532),speed=rush*rush;
      const bump=pulse(t,.521,.69),away=phase(t,.523,.943);
      const skidTime=phase(t,.55,.92);
      const hoof=pulse(t,.105,.161)+pulse(t,.206,.26)+pulse(t,.304,.368);
      const x=-1.047-.262*wind+.554*speed+.493*ease(skidTime,0,1);
      actor.position.set(x,.054*hoof+.128*bump,0);
      actor.rotation.set(0,.48+.64*wind+.628*pulse(t,.372,.61),-.083*wind-.136*speed+.226*bump+.136*skidTime);
      actor.userData.mood=t<.508?'alert':t<.599?'brace':'happy';
      crest.position.copy(actor.position);crest.position.y+=.001;
      crest.rotation.copy(actor.rotation);
      crest.scale.setScalar(.92*draw);
      steam.forEach(({mesh:v,smoke},i)=>{
        const p=phase(t,.219+(i%5)*.021,.39+(i%5)*.021);
        v.position.set(x+.221+.372*p,.311-.093*arc(p)+.113*p*p,(i<5?-1:1)*(.043+.287*p));
        smoke.opacity=.69*(1-p);
        v.scale.setScalar(.2+1.35*p);
        v.visible=p>0&&p<1;
      });
      target.userData.mood=t<.103?'idle':t<.376?'awe':t<.545?'brace':'shock';
      target.rotation.x=-.136*wind;
      if(t>=.523)defeated(target,away,1.87,.939,2.5);
      puff(phase(t,.336,.596),-1.43,0,.918);
      impact(phase(t,.519,.724),-.124,Math.max(.572,face),.19);
      skid(phase(t,.619,.957),-.444,-.049,.81);
      rebound(phase(t,.808,.954),1.54,.06,.65);
      const spread=ease(t,.455,.707)*(1-ease(t,.817,1));
      return {x:-.52-.101*wind+1.133*ease(t,.431,.744)-.613*ease(t,.814,1),
        y:.669-.109*wind+.38*arc(away)+.046*bump,width:2.578+1.176*spread,height:1.873+1.16*arc(away),
        pan:.183-.182*speed-.063*away,tilt:.131+.142*away};
    }};
}

function ride({stage,actor,target,white}:Cast):Performance{
  const horse=mountKnight(actor,white);
  const puff=dust(stage),landing=dust(stage),impact=burst(stage),wave=shockwave(stage,white?0xffdb94:0x9dbfff);
  return {duration:duelMs.gallop,sample:.522,cues:[[.064,'step'],[.208,'hoof'],[.303,'hoof'],[.389,'hoof'],[.444,'swing'],[.648,'slam'],[.717,'hoof'],[.792,'hoof'],[.903,'chime']],
    pose(t){
      const open=ease(t,.016,.196)*(1-ease(t,.78,.953));
      const run=phase(t,.167,.432),flight=phase(t,.432,.658),up=arc(flight);
      const cycle=run*2.06+flight*.43+phase(t,.658,.862)*1.33;
      const settle=phase(t,.66,.934),hit=pulse(t,.654,.715);
      const walk=phase(t,.188,.95);
      const rear=pulse(t,.042,.254);
      const x=-2.095+.84*run+.983*flight+.272*ease(settle,0,1);
      const lift=horse.pose(open,cycle,up,mix(.106,.06,flight));
      actor.position.set(x,lift+1.234*up+.079*rear-.027*hit,0);
      actor.rotation.set(0,.644+.683*open+.157*run-.692*settle,.218*rear+.202*Math.sin(flight*tau)-.087*hit);
      actor.userData.mood=t<.629?'alert':t<.71?'brace':'happy';
      target.userData.mood=t<.16?'idle':t<.349?'shock':t<.548?'awe':'brace';
      target.rotation.x=-.158*pulse(t,.262,.57);
      const squash=ease(t,.606,.656);
      target.scale.y*=1-.94*squash;
      target.scale.x*=1+.33*squash;
      target.visible=t<.658;
      puff(phase(t,.363,.586),-1.416,-.074,.796);
      landing(phase(t,.646,.903),-.132,0,1.23);
      impact(phase(t,.638,.806),0,.167,.167);
      wave(phase(t,.65,.847),1.054);
      return {x:-1.336+1.129*ease(t,.213,.682)+.207*settle,
        y:.791+.527*up-.07*hit,width:4.209-1.653*walk,height:2.095+1.168*up,
        pan:.061+.242*run-.337*settle,tilt:.21-.127*up+.113*hit};
    },dispose:horse.dispose};
}

// The effects and captured piece use the same facing convention in every shot.
// A rigged actor is posed in the physical frame, never reflected with the FX.
export function buildDuel(kind:Signature,actor:T.Group,target:T.Group,stage:T.Group,white:boolean,sign:number,continues=false):Performance{
  const actorSize=actor.scale.x,targetSize=target.scale.x;
  const face=facePoint[target.userData.type as PieceSymbol][0]*targetSize;
  const cast={actor,target,stage,white,face,continues};
  const action=kind==='judgement'?judgement(stage,actor,target,white,face):
    ({shield:shieldBash,whistle:whistleChase,charge:bullRush,gallop:ride,slap:royalSlap})[kind](cast);
  stage.scale.x=sign;
  // Bonus exits take over once the right arm has folded back. Keep the
  // captured piece on its square and skip the ordinary departure cues.
  const cut=continues?(kind==='shield'?cutAt.shield:cutAt.slap):1;
  const cues:Performance['cues']=action.cues
    .filter(([at])=>!continues||at<.63).map(([at,cue])=>[at/cut,cue]);
  return {...action,cues,duration:action.duration*cut,pose(time){
    const t=time*cut;
    actor.scale.setScalar(actorSize);
    target.scale.setScalar(targetSize);
    actor.rotation.set(0,.478,0,'ZXY');
    target.rotation.set(0,-.431,0,'ZXY');
    target.position.set(0,0,0);target.visible=true;
    const shot=action.pose(t);
    for(const model of [actor,target]){
      if(model===actor&&hasHandRig(kind))continue;
      model.position.x*=sign;
      model.rotation.y*=sign;
      model.rotation.z*=sign;
    }
    shot.x*=sign;shot.pan*=sign;
    return shot;
  }};
}
