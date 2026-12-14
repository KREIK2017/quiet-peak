import * as THREE from 'three';

export function courtroom(stage:THREE.Group, judge:THREE.Group, king:THREE.Group){
  const material=(color:number,metalness=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.48});
  const oak=material(0x804630), wood=material(0x482729), brass=material(0xffbf55,.28);
  const iron=material(0x53697e,.26), black=material(0x121929), velvet=material(0x992f43);
  const group=(parent:THREE.Group,x:number,y:number,z:number)=>{
    const g=new THREE.Group();
    g.position.set(x,y,z);parent.add(g);return g;
  };
  function mesh(parent:THREE.Group,geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number){
    const m=new THREE.Mesh(geo,mat);
    m.position.set(x,y,z);
    m.castShadow=m.receiveShadow=true;
    parent.add(m);return m;
  }
  const box=(p:THREE.Group,m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>
    mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z);

  const floor=group(stage,0,.37,0);
  box(floor,wood,0,-.14,0,4.9,.21,3.8);
  box(floor,brass,0,-.06,0,4.94,.035,3.84);
  box(floor,oak,0,-.02,0,4.98,.04,3.88);
  box(floor,velvet,1,.008,.23,1.96,.016,3.28);
  for(const x of [.09,1.91]) box(floor,brass,x,.019,.23,.028,.008,3.28);

  const desk=group(floor,-1.13,0,-.57);
  box(desk,wood,0,.36,0,1.94,.72,1.2);
  box(desk,oak,0,.37,.605,1.68,.46,.045);
  box(desk,brass,0,.7,0,2.06,.044,1.27);
  box(desk,oak,0,.77,0,2.1,.1,1.3);
  for(const x of [-.9,.9]) box(desk,brass,x,.36,.61,.038,.64,.04);
  mesh(desk,new THREE.OctahedronGeometry(.2),brass,0,.37,.66).scale.z=.45;
  judge.position.set(-.34,.82,-.08);
  judge.rotation.y=.48;
  desk.add(judge);
  const block=mesh(desk,new THREE.CylinderGeometry(.24,.26,.09,12),wood,.58,.865,.32);
  block.receiveShadow=true;
  const hammer=group(desk,-.1,1.115,.32);
  mesh(hammer,new THREE.DodecahedronGeometry(.106),material(0xffecc9),0,0,0);
  box(hammer,oak,.33,0,0,.68,.078,.082);
  mesh(hammer,new THREE.CylinderGeometry(.14,.14,.41,10),wood,.68,0,0);
  for(const y of [-.13,.13]) mesh(hammer,new THREE.CylinderGeometry(.146,.146,.043,10),brass,.68,y,0);

  const cell=group(floor,1,.016,.27);
  cell.add(king);
  const face=group(king,0,.735,.155);
  const ivory=new THREE.MeshBasicMaterial({color:0xfff4da});
  const pupils=[-1,1].map(sign=>{
    mesh(face,new THREE.SphereGeometry(.081,12,8),ivory,.082*sign,0,0);
    return mesh(face,new THREE.SphereGeometry(.038,8,6),black,.082*sign,0,.064);
  });
  const rim=new THREE.PointLight(0xffd69a,3.2,3.5);
  rim.position.set(-.38,1.56,1.45);cell.add(rim);

  const cage=group(cell,0,6.6,0);
  cage.name='cage';
  for(const x of [-.75,.75]){
    for(const z of [-.75,.75]){
      box(cage,iron,x,.93,z,.087,1.86,.087);
      for(const y of [.12,1.76]) box(cage,brass,x,y,z,.112,.12,.112);
    }
    for(const y of [.055,1.84]) {
      box(cage,iron,x,y,0,.11,.11,1.5);
      box(cage,iron,0,y,x,1.6,.11,.11);
    }
    for(const z of [-.45,-.15,.15,.45]) box(cage,iron,x,.93,z,.048,1.8,.048);
  }
  for(const x of [-.45,-.15,.15,.45]){
    box(cage,iron,x,.93,-.75,.046,1.8,.046);
    box(cage,iron,x,1.84,0,.046,.054,1.5);
  }
  const gate=group(cage,-.717,0,.81);
  gate.name='gate';
  for(const x of [0,.28,.52,.92,1.17,1.43]) box(gate,iron,x,.94,0,.046,1.65,.05);
  for(const y of [.15,1.74]) box(gate,iron,.715,y,0,1.48,.078,.085);
  for(const y of [.32,1.53]) mesh(gate,new THREE.CylinderGeometry(.064,.064,.19,8),brass,0,y,0);
  const lock=group(cage,.66,.82,.92);
  lock.name='lock';
  const shackle=mesh(lock,new THREE.TorusGeometry(.098,.028,6,14),iron,0,.115,0);
  box(lock,brass,0,0,0,.33,.28,.14);
  box(lock,black,0,-.015,.075,.04,.092,.012);
  mesh(lock,new THREE.SphereGeometry(.044,8,6),black,0,.026,.076);
  const sparks=Array.from({length:16},(_,i)=>mesh(cell,new THREE.OctahedronGeometry(.062),i%2?brass:ivory,0,0,0));

  // All beats use normalized time, including the two mechanical impacts.
  const smooth=THREE.MathUtils.smoothstep;
  const pulse=(t:number,a:number,b:number)=>Math.sin(Math.PI*smooth(t,a,b));
  return (t:number)=>{
    hammer.rotation.z=.18+.88*smooth(t,.01,.15)-1.06*smooth(t,.15,.22)+.19*pulse(t,.22,.29);
    judge.rotation.z=-.12*pulse(t,.14,.27);
    const fall=THREE.MathUtils.clamp((t-.285)/.165,0,1);
    const bounce=.148*pulse(t,.45,.515)+.042*pulse(t,.515,.55);
    cage.visible=t>.285;
    cage.position.y=6.6*(1-fall*fall)+bounce;
    const rush=smooth(t,.54,.675), recoil=smooth(t,.675,.73);
    king.position.z=.345*rush-.435*recoil+.09*smooth(t,.76,.84);
    king.position.y=.095*pulse(t,.22,.32)+.064*pulse(t,.56,.67)+.085*pulse(t,.685,.8);
    king.rotation.y=-.88+.9*smooth(t,.19,.33)+.22*pulse(t,.49,.59);
    king.rotation.x=-.19*pulse(t,.24,.45)+.18*pulse(t,.54,.68)-.28*pulse(t,.68,.8)+.24*smooth(t,.84,.96);
    king.rotation.z=.12*pulse(t,.45,.5)-.095*pulse(t,.5,.56);
    face.scale.y=1+.38*pulse(t,.28,.45)-.94*pulse(t,.435,.5)-.9*pulse(t,.705,.766)-.37*smooth(t,.86,.96);
    face.rotation.x=-king.rotation.x-.17;
    for(const eye of pupils){
      eye.position.y=.04*pulse(t,.24,.46)-.012*smooth(t,.8,.93);
      eye.position.x=Math.sign(eye.position.x)*.082+.032*pulse(t,.74,.92);
    }
    gate.rotation.y=-1.78*(1-smooth(t,.635,.72))-.085*pulse(t,.72,.765);
    lock.visible=t>=.755;
    lock.position.y=.82+.48*(1-smooth(t,.755,.825));
    lock.scale.setScalar(smooth(t,.755,.81)+.13*pulse(t,.81,.86));
    shackle.position.y=.115+.1*(1-smooth(t,.82,.85));
    lock.rotation.z=.18*pulse(t,.85,.89)-.07*pulse(t,.89,.93);
    sparks.forEach((s,i)=>{
      const u=smooth(t,.45,.59),a=i*Math.PI/8;
      const r=.78/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))+.49*u;
      s.position.set(Math.cos(a)*r,.06+(.23+.09*(i%3))*Math.sin(u*Math.PI),Math.sin(a)*r);
      s.scale.setScalar(Math.sin(Math.PI*u));
      s.visible=u>0&&u<1;
    });
  };
}
