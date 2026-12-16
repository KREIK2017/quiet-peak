import * as T from 'three';
import type {PieceSymbol, Color} from 'chess.js';
import {attach,carved,cord,loft,surface,turn,type Point} from './Carving';
import {pivot,referee,shield} from './Regalia';

const sizes={p:[.267,.45],r:[.346,.72],n:[.325,.33],b:[.311,.78],q:[.36,.91],k:[.38,.99]} as const;
// Top of each unscaled carving, including the crown, ears or mitre.
export const pieceHeight={p:.83,r:.916,n:1.199,b:1.289,q:1.324,k:1.479} as const;
export function figure(type:PieceSymbol,color:Color){
  const g=new T.Group(), white=color==='w';
  g.userData.color=color;
  const clay=surface(white?0xffebc3:0x344664),edge=surface(white?0xca8737:0x8dbddd,.38);
  const dark=surface(white?0x713818:0x14203c),gem=surface(white?0x178277:0xb75953,.2);
  const [radius,h]=sizes[type];
  const base:Point[]=[[0,0],[radius*.91,0],[radius,.04],[radius,.093],[radius*.86,.13],[radius*.8,.151],[radius*.76,.193],[radius*.66,.206]];
  const neck:Point[]=type==='r'?[[.21,.26],[.22,.55],[.29,.62],[.313,.69],[.313,.74],[.205,.74],[.205,.665],[0,.665]]:
    type==='n'?[[.214,.26],[.236,.29],[.21,h],[0,h]]:
    [[radius*.54,.259],[radius*.43,h*.71],[radius*.48,h-.102],[radius*.72,h-.044],[radius*.74,h],[0,h]];
  const plinth=type==='n'?pivot(g):g;
  if(type==='n')plinth.name='plinth';
  attach(plinth,turn([...base,...neck]),clay);
  attach(plinth,turn([[radius*1.004,.05],[radius*1.008,.076],[radius,.082]]),edge);
  const collar=type==='r'?.306:radius*.75;
  attach(plinth,turn([[collar*.93,h-.047],[collar*1.03,h-.03],[collar*1.03,h-.011],[collar*.94,h+.002]]),edge);
  if(type==='p'){
    shield(g,white);
    attach(g,loft([[.421,.106,.106,0],[.52,.194,.194,0],[.64,.211,.211,0],[.74,.167,.167,0],[.81,.086,.086,0],[.83,0,0,0]],14),clay);
  }else if(type==='r'){
    for(let i=0;i<6;i++){
      const pivot=new T.Group();g.add(pivot);pivot.rotation.y=i*Math.PI/3;
      attach(pivot,carved([[-.103,0],[.103,0],[.092,.147],[.07,.171],[-.07,.171],[-.092,.147]],.106,.01),clay,0,.735,.251);
      attach(pivot,carved([[-.025,0],[0,.035],[.025,0],[0,-.035]],.01,.003),edge,0,.82,.318);
    }
    attach(g,turn([[.209,.233],[.219,.284],[.218,.324]]),dark);
  }else if(type==='n'){
    const nod=pivot(g,0,.33,0);nod.name='neck';
    const horse=pivot(nod,0,-.33,0);horse.name='horse';
    attach(horse,loft([[.28,.21,.205,0],[.4,.205,.226,-.025],[.57,.157,.18,-.086],[.72,.126,.159,-.075],[.85,.137,.164,-.045],[.98,.12,.143,0],[1.047,.062,.105,0],[1.06,0,0,0]],12),clay);
    const head=attach(horse,loft([[-.3,.105,.094,0],[-.263,.117,.11,0],[-.168,.097,.088,0],[.035,.152,.147,0],[.145,.144,.139,0],[.233,.086,.091,0],[.248,0,0,0]],12),clay,0,.872,.13);
    head.rotation.x=-1.05;
    // Close the front of the head past the noseband, rounding down to the chin.
    const muzzle=attach(head,loft([
      [-.412,0,0,.023],[-.406,.068,.052,.022],[-.378,.112,.094,.009],
      [-.336,.127,.106,0],[-.296,.115,.104,-.003],[-.256,.11,.1,0],[-.248,0,0,0]
    ],14),surface(white?0xe4b88c:0x516589));
    muzzle.name='muzzle';
    const mane=attach(horse,carved([[.03,1.017],[-.103,1.075],[-.21,1],[-.187,.977],[-.292,.882],[-.247,.87],[-.343,.748],[-.297,.73],[-.378,.567],[-.331,.56],[-.35,.405],[-.236,.452],[-.18,.74]],.091),dark);
    mane.rotation.y=-Math.PI/2;
    for(const s of [-1,1]){
      attach(horse,loft([[.989,.061,.079,0],[1.076,.054,.072,-.009],[1.199,0,0,.037]],7),clay,s*.088);
      cord(horse,edge,.013,[s*.116,1.026,-.058],[s*.159,.86,.089],[s*.101,.725,.342]);
      attach(horse,new T.OctahedronGeometry(.034),gem,s*.157,.847,.098);
      const nostril=attach(muzzle,new T.SphereGeometry(.024,9,7),dark,s*.063,-.375,.081);
      nostril.rotation.set(.68,.4*s,.27*s);
      nostril.scale.set(.76,1.1,.29);
    }
    attach(head,turn([[.116,-.246],[.116,-.207]],12),edge);
  }else if(type==='b'){
    referee(g,white);
    const mitre=attach(g,carved([[-.109,0],[-.182,.13],[-.139,.257],[-.012,.442],[.096,.311],[-.038,.141],[-.008,.113],[.128,.261],[.181,.14],[.109,0]],.174,.011),clay,0,.766);
    mitre.rotation.y=.27;
    attach(g,new T.OctahedronGeometry(.054),edge,0,1.235);
  }else if(type==='q'){
    attach(g,loft([[h-.04,.222,.222,0],[1.04,.264,.264,0],[1.12,.154,.154,0],[1.18,0,0,0]],16,.09),clay);
    for(let i=0;i<8;i++){
      const sprig=new T.Group();g.add(sprig);sprig.rotation.y=i*Math.PI/4;
      const petal=attach(sprig,carved([[-.075,0],[.075,0],[.084,.15],[0,.305],[-.084,.15]],.038,.008),edge,0,.908,.209);
      petal.rotation.x=.37;
      attach(sprig,new T.DodecahedronGeometry(.041),gem,0,1.2,.322);
    }
    attach(g,new T.DodecahedronGeometry(.094),edge,0,1.23);
  }else{
    attach(g,loft([[.946,.22,.22,0],[1.057,.267,.267,0],[1.135,.19,.19,0],[1.183,.08,.08,0],[1.2,0,0,0]],16,.08),clay);
    attach(g,carved([[-.055,0],[.055,0],[.04,.13],[.15,.12],[.15,.214],[.04,.204],[.05,.306],[-.05,.306],[-.04,.204],[-.15,.214],[-.15,.12],[-.04,.13]],.083),edge,0,1.163);
    attach(g,new T.OctahedronGeometry(.055),gem,0,1.332,.058);
  }
  g.traverse(o=>{if(o instanceof T.Mesh)o.castShadow=true});
  g.scale.setScalar(.92);return g;
}

export function facing(x:number,z:number){
  return Math.atan2(-x,-z);
}

export type Mood='idle'|'check'|'alert'|'happy'|'sleep'|'shock'|'wonder'|'wink'|'brace'|'down'|'awe'|'judge'|'yawn'|'wary';
export const facePoint={p:[.637,.186],n:[.927,.157],b:[.596,.148],q:[.714,.158],k:[.765,.164],r:[.51,.207]} as const;
// Half width of the carving at eye level, measured before the board scale.
export const faceRadius={p:.211,r:.218,b:.147,n:.152,q:.167,k:.178} as const;
export function expression(g:T.Group,type:PieceSymbol,seed:number){
  const horse=type==='n';
  const face=pivot(g.getObjectByName('horse')??g);face.name='face';
  const [y,z]=facePoint[type];
  face.position.set(0,y,z);
  const pupil=new T.MeshBasicMaterial({color:0x160f21}), ivory=new T.MeshBasicMaterial({color:0xfff9df});
  const wet=new T.MeshBasicMaterial({color:0xc9faff});
  const blue=new T.MeshBasicMaterial({color:0x267698});
  const trim=g.userData.color==='b'?new T.MeshBasicMaterial({color:0xb8cbe4}):pupil;
  const eyes=[-1,1].map(s=>{
    const socket=new T.Group();face.add(socket);
    socket.position.x=s*(horse?.122:.073);
    socket.rotation.y=s*(horse?1.06:.18);
    socket.rotation.x=-.16;
    if(horse)socket.scale.setScalar(.81);
    const eye=attach(socket,new T.SphereGeometry(.072,10,7),ivory);
    eye.scale.z=.72;
    const iris=attach(socket,new T.SphereGeometry(.037,9,6),pupil,0,0,.043);
    const brow=attach(socket,carved([[-.052,.005],[-.025,.018],[.022,.017],[.052,.008],
      [.046,-.006],[-.01,0],[-.045,-.008]],.009,.002),trim,0,.092,horse?.035:.055);
    const lid=attach(socket,new T.TorusGeometry(.051,.011,7,16,Math.PI),trim,0,0,.049);
    lid.scale.set(1,.51,1);
    const shine=attach(iris,new T.SphereGeometry(.012,6,5),wet,-.011,.012,.033);
    const color=attach(iris,new T.RingGeometry(.021,.032,14),blue,0,0,.031);
    const tear=attach(socket,new T.SphereGeometry(.012,6,5),wet,s*.026,-.058,.031);
    tear.scale.set(1.37,.54,.67);
    return {eye,iris,brow,lid,shine,color,tear,s};
  });
  const mouth=new T.Group();face.add(mouth);
  mouth.position.set(0,horse?-.253:-.094,horse?.339:.037);
  if(horse)mouth.rotation.x=.32;
  const smile=attach(mouth,new T.TorusGeometry(.051,.012,5,12,Math.PI),pupil);
  if(g.userData.color==='b')smile.material=trim;
  const gasp=attach(mouth,new T.RingGeometry(.012,.036,10),pupil);
  const breath=attach(mouth,new T.CircleGeometry(.046,14),pupil);
  const lip=attach(mouth,new T.RingGeometry(.044,.051,14),new T.MeshBasicMaterial({color:0xd19c82}),0,0,.002);
  const tongue=attach(mouth,new T.CircleGeometry(.022,10),new T.MeshBasicMaterial({color:0xb45658}),0,-.021,.003);
  tongue.scale.set(1.15,.42,1);
  face.traverse(o=>{if(o instanceof T.Mesh)o.castShadow=false});
  return (time:number,mood:Mood,gaze=0)=>{
    const phase=time+seed*3.71;
    const judging=mood==='judge',yawn=mood==='yawn',wary=mood==='wary';
    const blink=!time?0:Math.pow(Math.max(0,Math.cos(phase*1.72)),220);
    const fear=mood==='check'||mood==='shock', joy=mood==='happy'||mood==='wink';
    const awe=mood==='awe',wide=awe||fear||mood==='wonder'||mood==='down';
    for(const {eye,iris,brow,lid,shine,color,tear,s} of eyes){
      const shut=mood==='sleep'||mood==='brace'||(mood==='wink'&&s===1);
      const open=awe?1.19+.04*Math.sin(phase*6):shut?0:mood==='wink'?1:
        Math.max(0,(judging?(s===1?.59:.84):yawn?.16:wary?.88:wide?1.22:joy?.84:1)-blink);
      lid.visible=open<.24;
      lid.rotation.z=mood==='sleep'?Math.PI:mood==='brace'?s*.31:0;
      eye.visible=iris.visible=!lid.visible;
      eye.scale.y=open;iris.scale.y=open;
      iris.position.x=judging?-.006*s:wary||mood==='check'?gaze*.026:awe?-.01*s:horse?-s*.018:.014*Math.sin(phase*2.35);
      iris.position.y=judging?.008:awe?.039+.002*Math.sin(phase*18):shut?0:mood==='down'?-.023:wide?.022:0;
      shine.visible=color.visible=tear.visible=awe;
      brow.rotation.z=judging?(s===1?.36:.17):wary?-.31*s:s*(awe?-.32:fear?-.47:mood==='alert'||mood==='brace'?.38:.05*Math.sin(phase));
      brow.position.y=judging?(s===1?.063:.091):awe?.119+.003*Math.cos(phase*16):wide?.115:shut?.067:.093;
    }
    smile.visible=!wide&&!yawn;
    smile.rotation.z=judging||wary||mood==='brace'||mood==='sleep'?0:Math.PI;
    smile.scale.y=judging?.52:joy?.85:.29;
    gasp.visible=wide&&!awe;
    gasp.scale.setScalar(fear?1:.64);
    breath.visible=lip.visible=tongue.visible=awe||yawn;
    breath.scale.set(yawn?.76:1.37,yawn?1.04:.79+.09*Math.sin(phase*7),1);
    lip.scale.copy(breath.scale);
    mouth.position.y=(horse?-.253:-.094)-(awe?.013:0);
  };
}

