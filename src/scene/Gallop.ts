import * as T from 'three';
import {attach,carved,cord,loft,release,surface} from './Carving';
import {pivot} from './Regalia';

const ease=T.MathUtils.smoothstep;
const tau=Math.PI*2;
const fore=.323,shin=.308;
const lift=.27;

// The chess bust stays intact. A chest, saddle and four two-link legs unfold
// underneath while the pedestal folds away. +Z is the direction of travel.
export function mountKnight(knight:T.Group,white:boolean){
  const plinth=knight.getObjectByName('plinth')!;
  const neck=knight.getObjectByName('neck')!;
  const rig=pivot(knight,0,.32,0);
  const horse=pivot(rig,0,-.32,0);
  const hide=surface(white?0xffebc3:0x344664),hair=surface(white?0x713818:0x101833);
  const gold=surface(white?0xcb833d:0x9dbde6,.35),cloth=surface(white?0x08605e:0x792332);
  const hoof=surface(0x282039);
  const trunk=attach(horse,loft([
    [-.49,0,0,0],[-.441,.14,.151,0],[-.347,.2,.208,0],[-.245,.19,.196,.013],
    [-.075,.174,.165,.027],[.09,.212,.211,.014],[.222,.211,.22,0],[.315,.153,.165,0],[.373,0,0,0]
  ],12),hide,0,.341,-.17);
  trunk.rotation.x=Math.PI/2;
  for(const s of [-1,1]){
    const flap=attach(horse,carved([[-.17,.102],[-.082,.15],[.153,.086],[.129,-.093],[.078,-.14],[-.112,-.135]],.016,.005),cloth,s*.18,.41,-.285);
    flap.rotation.y=s*Math.PI/2;
    attach(horse,new T.OctahedronGeometry(.052),gold,s*.2,.36,-.271).scale.x=.36;
    cord(horse,gold,.013,[s*.194,.474,-.133],[s*.204,.302,-.161],[s*.203,.285,-.39],[s*.198,.425,-.458]);
  }
  attach(horse,loft([[.48,.166,.19,-.292],[.545,.154,.174,-.309],[.614,.112,.156,-.31],[.626,0,0,-.31]],10),hair);
  const tail=pivot(horse,0,.425,-.558);
  attach(tail,loft([[0,0,0,0],[.025,.052,.059,.095],[.083,.076,.088,.183],
    [.146,.093,.092,.259],[.266,.072,.062,.328],[.319,.042,.049,.39],[.335,0,0,.491]],9,.13),hair);
  for(const s of [-1,1]){
    const strand=attach(tail,loft([[.02,.024,.044,.089],[.093,.052,.072,.19],
      [.17,.048,.057,.304],[.229,.027,.049,.414],[.241,0,0,.505]],7),hair,.047*s);
    strand.rotation.z=.108*s;
  }
  tail.rotation.x=-2.83;
  const legs=Array.from({length:4},(_,i)=>{
    const front=i<2,side=i%2?1:-1;
    const hip=pivot(horse,side*.116,.326,front?.043:-.489);
    const knee=pivot(hip,0,-fore,0),ankle=pivot(knee,0,-shin,0);
    attach(hip,loft([[-fore-.016,.046,.048,0],[-.261,.055,.061,.003],
      [-.142,.075,.088,front?-.019:.018],[-.032,.094,.132,0],[.097,.071,.089,0],[.131,0,0,0]],8),hide);
    attach(knee,loft([[-shin-.01,.036,.044,0],[-.208,.037,.04,-.015],[-.08,.04,.05,-.015],[.01,.058,.068,0],[.051,0,0,0]],8),hide);
    attach(knee,loft([[-.269,.042,.049,-.003],[-.238,.043,.049,-.009]],8),gold);
    attach(ankle,loft([[-.07,0,0,.024],[-.069,.059,.084,.024],[-.047,.06,.082,.026],[.008,.044,.052,0],[.02,0,0,0]],8),hoof);
    return {hip,knee,ankle,front,phase:[0,.13,.56,.67][i]!};
  });

  function pose(open:number,cycle:number,flight:number,step=.174){
    const extension=ease(open,0,1);
    plinth.scale.setScalar(Math.max(.001,1-ease(open,.02,.78)));
    plinth.visible=open<.78;
    rig.visible=open>.01;
    rig.scale.setScalar(Math.max(.001,extension));
    const stride=Math.sin(cycle*tau);
    neck.rotation.x=extension*(.118*stride*(1-flight)-.21*flight);
    tail.rotation.x=-3.13+.14*stride+.319*flight;
    tail.rotation.z=.24*Math.sin(cycle*tau-.3);
    const bounce=(.027+.027*stride)*(1-flight);
    for(const {hip,knee,ankle,front,phase} of legs){
      const p=((cycle+phase)%1+1)%1;
      // Stance travels backwards at board speed. During swing the hoof clears
      // the ground before reaching forward for its next contact.
      const support=.42;
      const swing=Math.max(0,(p-support)/(1-support));
      const reach=step*(p<support?1-2*p/support:-1+2*ease(swing,0,1));
      const dz=T.MathUtils.lerp(reach,front?.25:-.244,flight);
      const raise=(front?.16:.137)*Math.sin(Math.PI*swing);
      const down=.326+lift-.069+bounce-T.MathUtils.lerp(raise,.204,flight);
      const length=Math.min(fore+shin-.001,Math.hypot(down,dz));
      const bend=front?1:-1;
      const aim=Math.atan2(dz,down);
      const angle=Math.acos(T.MathUtils.clamp((length*length+fore*fore-shin*shin)/(2*fore*length),-1,1));
      const joint=Math.acos(T.MathUtils.clamp((length*length-fore*fore-shin*shin)/(2*fore*shin),-1,1));
      hip.rotation.x=-aim-bend*angle;
      knee.rotation.x=bend*joint;
      ankle.rotation.x=-hip.rotation.x-knee.rotation.x+.41*(flight+raise);
    }
    return knight.scale.y*extension*(lift+bounce);
  }

  return {pose,dispose(){
    release(rig);
    plinth.scale.setScalar(1);
    plinth.visible=true;
    neck.rotation.x=0;
  }};
}

export function shortTurn(a:number,b:number,t:number){
  return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
}
