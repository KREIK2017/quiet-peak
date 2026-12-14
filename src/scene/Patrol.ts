import * as THREE from 'three';

export function officer(sign:number){
  const root=new THREE.Group(), torso=new THREE.Group();
  root.add(torso);
  const navy=0x172b50, blue=0x347dd1, gold=0xffc04b, skin=0xf3b080, black=0x111825;
  function part(parent:THREE.Group,geometry:THREE.BufferGeometry,color:number,x:number,y:number,z:number){
    const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,flatShading:true}));
    mesh.position.set(x,y,z); mesh.castShadow=true; parent.add(mesh);
    return mesh;
  }
  function box(parent:THREE.Group,color:number,w:number,h:number,d:number,x:number,y:number,z:number){
    return part(parent,new THREE.BoxGeometry(w,h,d),color,x,y,z);
  }
  part(torso,new THREE.CylinderGeometry(.195,.17,.36,8),blue,0,.49,0);
  part(torso,new THREE.CylinderGeometry(.182,.18,.07,8),black,0,.36,0);
  box(torso,gold,.085,.05,.03,0,.36,.176);
  box(torso,navy,.052,.21,.03,0,.53,.18);
  part(torso,new THREE.OctahedronGeometry(.055),gold,.103,.58,.161);
  part(torso,new THREE.DodecahedronGeometry(.218),skin,0,.83,0);
  box(torso,black,.355,.072,.062,0,.86,.161);
  box(torso,black,.125,.027,.04,0,.764,.188);
  part(torso,new THREE.CylinderGeometry(.247,.197,.133,10),navy,0,1.027,0);
  box(torso,navy,.36,.038,.21,0,.957,.15);
  part(torso,new THREE.OctahedronGeometry(.053),gold,0,1.03,.22);
  const lamp=part(torso,new THREE.SphereGeometry(.062,8,5),0xffffff,0,1.11,0);
  const limbs=[-1,1].map(side=>{
    const leg=new THREE.Group(),arm=new THREE.Group();
    root.add(leg); torso.add(arm);
    leg.position.set(side*.09,.33,0);arm.position.set(side*.2,.61,0);
    box(leg,navy,.124,.24,.14,0,-.119,0);
    box(leg,black,.14,.095,.217,0,-.28,.032);
    box(arm,blue,.11,.235,.12,0,-.102,0);
    part(arm,new THREE.DodecahedronGeometry(.075),skin,0,-.246,0);
    return {leg,arm,side};
  });
  function pose(phase:number,run:number,grip:number,blink:number){
    torso.position.y=.045*Math.abs(Math.sin(phase))*run-.07*Math.sin(grip*Math.PI);
    torso.rotation.z=.065*Math.sin(phase)*run;
    torso.rotation.x=.16*run;
    lamp.material.emissive.setHex(sign<0?0x207aff:0xff2545);
    lamp.material.emissiveIntensity=blink*2;
    lamp.material.color.setHex(sign<0?0x327aff:0xe33850);
    for(const {leg,arm,side} of limbs){
      const swing=Math.sin(phase)*side*run;
      leg.rotation.x=swing*.79;
      const hold=side===-sign?grip:0;
      arm.rotation.x=-swing*.83*(1-hold);
      arm.rotation.z=side*(.14+hold*1.52);
    }
  }
  return {root,pose,sign};
}
