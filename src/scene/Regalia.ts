import * as T from 'three';
import {attach,carved,cord,loft,surface,turn,type Point} from './Carving';

export function pivot(parent:T.Object3D,x=0,y=0,z=0){
  const node=new T.Group();
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}

export function star(n:number,inner=.42):Point[]{
  return Array.from({length:2*n},(_,i)=>{
    const a=i*Math.PI/n;
    const r=i%2?inner:1;
    return [r*Math.sin(a),r*Math.cos(a)];
  });
}

// Reliefs share the same crest, from a pawn's shield to the queen's halo.
export function shield(parent:T.Group,white:boolean){
  const plate=pivot(parent,-.151,.321,.176);
  plate.name='shield';
  plate.rotation.set(-.12,-.56,.09);
  const gold=surface(white?0xe0a14a:0xb6cfff,.45);
  const field=surface(white?0x09655f:0x492966,.17);
  const shadow=surface(white?0x66341c:0x1d152c);
  const enamel=surface(white?0xffefd1:0xff9f58,.23);
  const rim:Point[]=[[-.153,.104],[-.067,.126],[0,.16],[.067,.126],[.153,.104],
    [.15,-.011],[.125,-.086],[.083,-.126],[0,-.183],[-.083,-.126],[-.125,-.086],[-.15,-.011]];
  attach(plate,carved(rim,.036,.006),shadow);
  attach(plate,carved(rim,.014,.006),gold,0,0,.022);
  attach(plate,carved(rim,.009,.002),field,0,0,.035).scale.set(.873,.877,1);
  attach(plate,carved(star(4,.4),.09,.025),gold,0,0,.045).scale.set(.071,.098,.067);
  attach(plate,new T.OctahedronGeometry(.034),enamel,0,0,.054).scale.set(.84,1.3,.52);
  for(const s of [-1,1]){
    for(const [x,y] of [[.119,.081],[.087,-.073]] as const){
      attach(plate,new T.DodecahedronGeometry(.012),gold,s*x,y,.043);
    }
    const chevron=attach(plate,carved([[0,-.14],[.085,-.075],[0,-.112]],.004,.001),enamel,0,0,.042);
    chevron.scale.x=s;
  }
  cord(plate,shadow,.017,[-.072,0,-.03],[0,0,-.09],[.072,0,-.03]);
}

export function referee(parent:T.Group,white:boolean){
  const braid=surface(white?0x8e322d:0xc98638),metal=surface(white?0xb87723:0x9fcddd,.55),black=surface(0x171728);
  const pendant=pivot(parent,0,.42,.165);
  pendant.name='lanyard';
  for(const side of [-1,1]){
    cord(pendant,braid,.009,[side*.154,.11,-.16],[side*.14,.06,-.045],[side*.077,-.02,.022],[0,-.074,.042]);
  }
  const whistle=pivot(pendant,0,-.096,.051);
  whistle.name='whistle';
  whistle.rotation.x=.48;
  const tube=attach(whistle,turn([[0,-.055],[.042,-.055],[.046,-.044],[.046,.044],[.042,.055],[0,.055]],12),metal);
  tube.rotation.z=Math.PI/2;
  for(const s of [-1,1]){
    attach(whistle,new T.TorusGeometry(.031,.006,5,12),black,s*.057,0,0).rotation.y=Math.PI/2;
  }
  const bill=attach(whistle,carved([[-.036,0],[.036,0],[.025,.095],[-.025,.095]],.033,.004),metal,0,.022,0);
  bill.rotation.x=-.72;
  attach(whistle,new T.BoxGeometry(.046,.016,.026),black,0,.052,-.013).rotation.x=-.72;
  attach(whistle,new T.TorusGeometry(.019,.006,5,10),metal,0,0,.051);
}

// Articulated parade glove. The palm faces +Z, the wrist is at the origin.
export function glove(parent:T.Group,white:boolean){
  const wrist=pivot(parent);
  const silk=surface(white?0xfff0cc:0xb5c6e7),cuff=surface(white?0x922435:0x482777);
  const gold=surface(white?0xf8b83c:0xffc15c,.36),stone=surface(white?0x0b947e:0xaf84ff,.2);
  attach(wrist,loft([[-.214,.032,.035,0],[-.18,.107,.079,0],[-.067,.117,.086,0],[.01,.087,.07,0]],12),cuff);
  for(const y of [-.157,-.057]){
    attach(wrist,loft([[y-.012,.116,.085,0],[y,.125,.095,0],[y+.011,.115,.086,0]],12),gold);
  }
  attach(wrist,new T.OctahedronGeometry(.046),stone,0,-.106,.094).scale.set(.87,1.12,.55);
  attach(wrist,loft([[-.045,.082,.062,0],[.052,.137,.076,0],[.156,.156,.061,0],[.205,.127,.044,0],[.218,.08,.04,0]],12),silk);
  const fingers=[.179,.225,.208,.153].map((length,i)=>{
    const base=pivot(wrist,(i-1.5)*.068,.17,0);
    const mid=pivot(base,0,length*.53,0);
    for(const segment of [base,mid]){
      const len=length*(segment===base?.54:.46);
      attach(segment,loft([[-.012,.03,.032,0],[.01,.036,.039,0],[len-.015,.031,.034,0],[len,.024,.027,0],[len+.01,0,0,0]],8),silk);
    }
    return {base,mid};
  });
  const thumb=pivot(wrist,-.099,.054,.023);
  attach(thumb,loft([[-.034,.046,.048,0],[.056,.054,.058,.013],[.126,.042,.044,.035],[.16,.025,.032,.054],[.176,0,0,.06]],9),silk);
  return {wrist,fold(curl:number){
    fingers.forEach(({base,mid},i)=>{
      base.rotation.z=(1.5-i)*.115*(1-curl);
      base.rotation.x=.08+(.98+i*.084)*curl;
      mid.rotation.x=.08+1.27*curl;
    });
    thumb.rotation.z=1-.5*curl;
    thumb.rotation.x=.33+.52*curl;
  }};
}

export function bullCrest(parent:T.Group,white:boolean){
  const crest=pivot(parent);
  const brass=surface(white?0xb75023:0xdf9942,.36),bone=surface(0xffefd3),red=surface(0xa32a26);
  for(const s of [-1,1]){
    const horn=pivot(crest,s*.223,.739,.04);
    horn.rotation.y=s*Math.PI/2;
    attach(horn,loft([[-.027,.073,.059,0],[.053,.089,.092,.057],[.115,.071,.074,.142],
      [.187,.048,.045,.204],[.283,.017,.023,.228],[.353,0,0,.22]],9),bone);
    attach(horn,loft([[-.044,.088,.08,0],[.017,.104,.116,.023],[.061,.091,.088,.064]],9),brass);
    const ribbon=attach(crest,carved([[0,0],[.105,.074],[.256,.036],[.205,-.002],[.231,-.053],[.103,.012]],.019,.005),red,-.18,.645,-.04);
    ribbon.rotation.y=s*.78+Math.PI;
    ribbon.position.z=s*.072;
  }
  attach(crest,turn([[.295,.616],[.312,.636],[.316,.68],[.306,.703]],20),red);
  attach(crest,new T.TorusGeometry(.072,.014,7,18),brass,0,.356,.24);
  return crest;
}

// Two articulated sleeves follow the hand without sliding the cuff off the wrist.
export function sleeve(parent:T.Group,white:boolean,royal:boolean){
  const joint=pivot(parent);
  const wool=surface(white?(royal?0xa82d40:0x155651):(royal?0x522982:0x622340));
  const velvet=surface(white?(royal?0x701626:0x0b413f):(royal?0x371b5d:0x48152d));
  const rim=surface(white?0xe9a33e:0xabbce3,.33);
  const arm=pivot(joint),elbow=pivot(joint);
  attach(arm,turn([[0,0],[.088,.007],[.106,.215],[.087,.413],[.083,.717],[.066,.92],[0,1.04]],10),wool);
  attach(arm,turn([[.096,.239],[.108,.28],[.1,.325]],10),rim);
  attach(elbow,turn([[0,-.01],[.074,0],[.082,.27],[.065,.7],[.06,1],[0,1]],10),velvet);
  attach(elbow,turn([[.067,.641],[.072,.666],[.068,.744]],10),rim);
  const cap=attach(joint,new T.DodecahedronGeometry(.081),wool);
  const shoulder=attach(joint,new T.DodecahedronGeometry(.11),wool);
  const vec=new T.Vector3(),axis=new T.Vector3(0,1,0),tip=new T.Vector3();
  function aim(part:T.Group,start:T.Vector3,end:T.Vector3,width:number){
    vec.subVectors(end,start);
    part.position.copy(start);
    part.scale.set(width,Math.max(.0001,vec.length()),width);
    part.quaternion.setFromUnitVectors(axis,vec.normalize());
  }
  return (x:number,y:number,hand:T.Group,amount:number)=>{
    joint.visible=amount>.001;
    if(!joint.visible)return;
    const width=amount*(royal?1:.8);
    tip.set(0,royal?-.146:-.021,0).applyEuler(hand.rotation).multiplyScalar(amount).add(hand.position);
    shoulder.position.set(x+.117,y,.074);
    shoulder.scale.setScalar(width);
    const length=shoulder.position.distanceTo(tip);
    const slack=Math.sqrt(Math.max(.004,(royal?.079:.059)-length*length*.25));
    cap.position.lerpVectors(shoulder.position,tip,.51);
    cap.position.x+=.051;
    cap.position.y-=slack*.81;
    cap.position.z+=slack*.74;
    cap.scale.setScalar(width);
    aim(arm,shoulder.position,cap.position,width);
    aim(elbow,cap.position,tip,width);
  };
}

// Two pairs of little shoes. Each step has a planted heel and a rolling toe.
export function boots(parent:T.Group,white:boolean){
  const leather=surface(white?0x73362b:0x1c1730);
  const sole=surface(0x161426),edge=surface(white?0xf9b750:0x9ec9eb,.35);
  const feet=[-1,1].map(side=>{
    const foot=pivot(parent);
    attach(foot,loft([[.002,.049,.097,.032],[.019,.056,.104,.032],[.032,.053,.101,.031]],9),sole);
    attach(foot,loft([[.029,.056,.103,.033],[.066,.054,.094,.035],[.089,.046,.048,0],
      [.17,.047,.05,0],[.202,.039,.037,0],[.21,0,0,0]],9),leather);
    attach(foot,loft([[.103,.049,.052,0],[.114,.052,.054,0],[.122,.048,.052,0]],9),edge);
    attach(foot,new T.OctahedronGeometry(.025),edge,0,.079,.062).scale.z=.58;
    return {side,foot};
  });
  return (amount:number,x:number,z:number,step:number,stride:number,yaw:number,ground=0)=>{
    for(const {side,foot} of feet){
      const p=((step+(side>0?1:0))%2)/2;
      const air=p>.5?Math.sin((p-.5)*Math.PI*2):0;
      const sweep=stride*(p<.5?.5-2*p:T.MathUtils.smoothstep(p,.5,1)-.5);
      foot.visible=amount>.006;
      foot.scale.setScalar(amount);
      foot.rotation.set(air*(.56-2.7*(p-.66)),yaw,.088*side*air,'YXZ');
      foot.position.set(x+amount*(sweep*Math.sin(yaw)+side*.115*Math.cos(yaw)),
        ground+.096*air*amount,z+amount*(sweep*Math.cos(yaw)-side*.115*Math.sin(yaw)));
    }
    return amount*(.135+.047*Math.abs(Math.sin(step*Math.PI)));
  };
}
