import * as T from 'three';
import type {Cue} from '../audio/GameAudio';
import {surface,attach,carved,turn,loft,cord} from './Carving';
export const specials=['ufo','piano','balloon','whale','magic'] as const;
export type Special=typeof specials[number];
export type Exit=Special|'pterodactyl'|'police'|'trapdoor'|'pistol';
export const titles:Record<Exit,string>={
  ufo:'НЛО • Контакт на дошці',piano:'Рояль • Останній акорд',balloon:'Повітряна куля • Без квитка',
  whale:'Кит • Море по коліна',magic:'Фокусник • Кролик замість ферзя',pterodactyl:'Птеродактиль • Обід з неба',
  police:'Поліція • Шаховий арешт',trapdoor:'Пастка • Мінус поверх',pistol:'Пістолет • Хід чорних'
};
export function chooseExit(white:boolean,r=Math.random()):Exit{
  if(!white)return 'pistol';
  if(r<.5)return 'pterodactyl';
  if(r<.75)return 'police';
  return specials[Math.min(4,Math.floor((r-.75)*20+1e-8))]!;
}

type Act={pose:(t:number)=>void,cues:[number,Cue][]};
export function buildAct(kind:Special,stage:T.Group,victim:T.Group):Act{
  const actor=new T.Group();stage.add(actor);
  const gold=surface(0xf1ad48,.32),cream=surface(0xffedc2),ink=surface(0x1c2038),red=surface(0xc73542);
  const mint=new T.MeshBasicMaterial({color:0x75fff2});
  const smooth=T.MathUtils.smoothstep;
  const pulse=(t:number,a:number,b:number)=>Math.sin(Math.PI*smooth(t,a,b));
  const size=victim.scale.x,base=victim.position.clone(),yaw=victim.rotation.y;
  const vanish=(v:number)=>victim.scale.setScalar(size*Math.max(.0001,1-v));
  if(kind==='ufo'){
    const hull=surface(0x367787,.36);
    attach(actor,turn([[0,-.17],[.36,-.17],[.57,-.126],[.91,-.037],[.94,.04],[.65,.16],[.435,.21],[0,.21]],24),hull);
    attach(actor,turn([[.928,-.01],[.956,.008],[.945,.035]],24),gold);
    const dome=surface(0x63e1dd);dome.transparent=true;dome.opacity=.45;dome.depthWrite=false;
    attach(actor,loft([[.19,.46,.46,0],[.34,.436,.436,0],[.54,.326,.326,0],[.66,.19,.19,0],[.7,0,0,0]]),dome);
    const alien=attach(actor,loft([[.22,.08,.08,0],[.39,.214,.16,0],[.52,.166,.14,0],[.6,0,0,0]]),surface(0xbde865));
    for(const s of [-1,1])attach(alien,new T.DodecahedronGeometry(.067),ink,s*.09,.427,.126).scale.y=1.42;
    const lamps=new T.Group();actor.add(lamps);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      attach(lamps,new T.DodecahedronGeometry(.045),i%2?mint:cream,.78*Math.sin(a),.118,.78*Math.cos(a));
    }
    const beam=attach(stage,new T.CylinderGeometry(.27,.63,1,16,1,true),new T.MeshBasicMaterial({color:0x53ffdc,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide}));
    const rings=[0,1,2].map(()=>attach(stage,new T.TorusGeometry(.44,.015,5,28),mint));
    return {cues:[[0,'orbit'],[.31,'beam'],[.74,'pop'],[.83,'orbit']],pose:t=>{
      const arrive=smooth(t,0,.26),exit=smooth(t,.78,1),lift=smooth(t,.34,.75);
      actor.position.set(-4*(1-arrive)+5*exit,1.96+.06*Math.sin(t*16)+exit,0);
      actor.rotation.z=.26*(1-arrive)-.32*exit;lamps.rotation.y=t*6;
      beam.visible=t>.26&&t<.79;beam.scale.y=actor.position.y-.15;beam.position.y=beam.scale.y/2;
      rings.forEach((m,i)=>{m.visible=beam.visible;m.rotation.x=Math.PI/2;m.position.y=((t*3+i/3)%1)*1.78});
      victim.position.y=base.y+lift*1.82;victim.rotation.y=yaw+lift*11;vanish(smooth(t,.51,.735));
    }};
  }
  if(kind==='piano'){
    const body: [number,number][]=[[-.95,-.46],[.95,-.46],[.95,.24],[.79,.4],[.39,.47],[.16,.71],[-.11,.94],[-.59,.98],[-.86,.87],[-.95,.65]];
    for(const [height,width,mat] of [[.62,.39,ink],[.83,.03,gold],[.885,.055,ink]] as const){
      const slab=attach(actor,carved(body,width,.019),mat,0,height,0);slab.rotation.x=-Math.PI/2;
    }
    for(const s of [-1,1]){
      for(const z of [-.36,.51]){
        attach(actor,turn([[.055,.046],[.057,.154],[.077,.29],[.105,.413]],8),ink,s*.78,0,z);
        attach(actor,new T.DodecahedronGeometry(.07),gold,s*.78,.068,z);
      }
    }
    attach(actor,carved([[-.95,0],[.95,0],[.95,.107],[-.95,.107]],.39),ink,0,.41,.62);
    const keys:T.Mesh[]=[];
    for(let i=0;i<21;i++){
      keys.push(attach(actor,new T.BoxGeometry(.081,.068,.36),cream,(i-10)*.087,.56,.655));
      if(![2,6].includes(i%7))attach(actor,new T.BoxGeometry(.048,.06,.22),ink,(i-9.5)*.087,.62,.57);
    }
    const notes=[-1,0,1].map(s=>{
      const note=attach(stage,carved([[0,0],[.1,.04],[.116,.36],[.24,.29],[.25,.36],[.081,.455],[.073,.125],[-.041,.124],[-.1,.055],[-.074,-.005]],.024,.008),gold);
      note.rotation.z=-s*.27;return note;
    });
    return {cues:[[.03,'fall'],[.385,'chord'],[.55,'bonk'],[.77,'sigh']],pose:t=>{
      const drop=Math.min(1,t/.39),hit=smooth(t,.31,.39);
      actor.position.y=4.8*(1-drop*drop)+.29*pulse(t,.39,.55)+.064*pulse(t,.55,.63);
      actor.rotation.z=.125*(1-drop);actor.rotation.y=-.23;
      victim.scale.y=size*(1-.98*hit);victim.visible=t<.39;
      keys.forEach((m,i)=>m.position.y=.56+.085*pulse(t,.39+i*.008,.58+i*.008));
      notes.forEach((m,i)=>{const u=smooth(t,.39+i*.044,.86+i*.044);m.position.set((i-1)*.52,.92+u*1.27,0);m.scale.setScalar(Math.sin(Math.PI*u))});
      actor.scale.setScalar(1-smooth(t,.81,1));
    }};
  }

  if(kind==='balloon'){
    const rows:[number,number,number,number][]=[[1.24,.17,.17,0],[1.45,.32,.32,0],[1.92,.68,.68,0],[2.28,.78,.78,0],[2.6,.69,.69,0],[2.84,.49,.49,0],[2.97,.25,.25,0],[3,0,0,0]];
    const canopy=loft(rows,32,.065);
    for(let i=0;i<canopy.index!.count;i+=6)canopy.addGroup(i,6,Math.floor(i/12)%2);
    actor.add(new T.Mesh(canopy,[red,cream]));
    attach(actor,turn([[0,0],[.314,0],[.38,.29],[.39,.33],[.342,.34],[.32,.19]],12),surface(0xb6632f));
    for(const y of [.08,.17,.26,.34])attach(actor,turn([[.32+y*.2,y],[.327+y*.2,y+.024]],12),gold);
    for(const x of [-1,1])for(const z of [-1,1])
      cord(actor,gold,.013,[.255*x,.319,.255*z],[.259*x,.99,.259*z],[.445*x,1.92,.445*z]);
    attach(actor,turn([[.19,1.22],[.2,1.28],[.188,1.32]]),gold);
    const flame=attach(actor,loft([[1.03,0,0,0],[1.15,.082,.082,0],[1.27,0,0,0]],8),new T.MeshBasicMaterial({color:0xff9a22}));
    return {cues:[[.03,'throne'],[.33,'step'],[.45,'flap'],[.69,'whistle']],pose:t=>{
      const open=smooth(t,0,.24),lift=smooth(t,.41,1);
      actor.scale.setScalar(open);actor.position.set(.66*Math.sin(lift*3),lift*4,0);
      flame.visible=Math.sin(58*t)>.01;
      // The basket belongs to the rotated stage, the passenger to the board.
      actor.localToWorld(victim.position.set(0,.16,0));
      victim.parent?.worldToLocal(victim.position);
      victim.scale.setScalar(size*(1-.38*open));
      victim.rotation.z=.1*Math.sin(t*21);
    }};
  }
  if(kind==='whale'){
    const ocean=surface(0x24779a),fin=surface(0x194462);
    const fish=attach(actor,loft([[-1.42,.09,.105,0],[-1.18,.13,.177,-.06],[-.65,.32,.35,-.1],[0,.49,.5,0],[.47,.492,.53,0],[.79,.402,.435,.047],[.95,.275,.264,.063],[1,.01,.01,.081]],18),ocean);
    const tail=attach(fish,carved([[-.65,-1.63],[-.55,-1.36],[-.34,-1.19],[0,-1.26],[.34,-1.19],[.55,-1.36],[.65,-1.63],[.34,-1.47],[0,-1.484],[-.34,-1.47]],.075),fin);
    for(const s of [-1,1]){
      const flipper=attach(fish,carved([[0,0],[.4,-.07],[.68,-.46],[.28,-.34]],.048),fin,s*.29,0,.18);
      flipper.scale.x=s;
      attach(fish,new T.DodecahedronGeometry(.081),cream,s*.39,.51,.28);
      attach(fish,new T.DodecahedronGeometry(.048),ink,s*.422,.54,.32);
    }
    cord(fish,cream,.031,[-.39,.62,.258],[0,.72,.462],[.39,.62,.258]);
    const spray=Array.from({length:20},(_,i)=>attach(stage,new T.OctahedronGeometry(.064+i%4*.019),i%2?mint:cream));
    return {cues:[[.12,'splash'],[.38,'cry'],[.54,'pop'],[.78,'splash']],pose:t=>{
      const u=smooth(t,.09,.91);
      actor.position.set((u-.5)*4,3.8*Math.sin(u*Math.PI)-2.46,0);
      actor.rotation.z=-Math.PI*u;tail.rotation.y=.54*Math.sin(t*24);
      victim.position.y=base.y+.832*pulse(t,.18,.57);
      vanish(smooth(t,.37,.48));
      spray.forEach((m,i)=>{
        const v=smooth(t,.07+(i%6)*.035,.74+i%4*.07),angle=i*2.39;
        m.position.set(Math.sin(angle)*v*1.82,Math.sin(v*Math.PI)*(.67+i%5*.25),Math.cos(angle)*v*1.13);
        m.scale.setScalar(Math.sin(Math.PI*v));
      });
    }};
  }
  const violet=surface(0x55246a);
  attach(actor,turn([[0,0],[.36,0],[.386,.05],[.323,.54],[.58,.565],[.59,.608],[.27,.618],[.279,.16],[0,.156]]),violet);
  attach(actor,turn([[.352,.381],[.337,.505]]),red);
  attach(actor,new T.OctahedronGeometry(.093),gold,0,.446,.338);
  const rabbit=new T.Group();actor.add(rabbit);
  attach(rabbit,loft([[0,.13,.15,0],[.17,.23,.213,0],[.33,.205,.18,0],[.402,.11,.08,0],[.43,0,0,0]],14),cream);
  const ears=[-1,1].map(s=>{
    const ear=attach(rabbit,loft([[0,.047,.05,0],[.26,.084,.055,0],[.425,.058,.043,0],[.49,0,0,0]],10),cream,.087*s,.34);
    attach(ear,loft([[.06,0,0,0],[.24,.047,.022,0],[.414,0,0,0]],8),red,0,0,.041);
    attach(rabbit,new T.DodecahedronGeometry(.04),ink,.093*s,.245,.178);
    return ear;
  });
  attach(rabbit,new T.OctahedronGeometry(.038),red,0,.155,.209);
  const stars=Array.from({length:12},()=>attach(stage,carved([[0,.15],[.027,.023],[.1,0],[.027,-.02],[0,-.15],[-.026,-.02],[-.1,0],[-.026,.023]],.01,.003),gold));
  return {cues:[[.12,'orbit'],[.39,'pop'],[.56,'chime'],[.84,'step']],pose:t=>{
    const appear=smooth(t,.49,.68);
    actor.scale.setScalar(smooth(t,0,.19)*(1-smooth(t,.88,1)));
    vanish(smooth(t,.22,.426));
    rabbit.position.y=.66*appear+.08*pulse(t,.64,.78);
    rabbit.scale.setScalar(appear);
    ears.forEach((ear,i)=>ear.rotation.z=(i?1:-1)*(.26+.19*Math.sin(t*43)));
    stars.forEach((star,i)=>{
      const u=smooth(t,.37,.81),a=i*2.4;
      star.position.set(Math.cos(a)*u*1.5,.57+Math.sin(a)*u+u,.35);
      star.rotation.z=a+u*2;star.scale.setScalar(Math.sin(Math.PI*u));
    });
  }};
}

