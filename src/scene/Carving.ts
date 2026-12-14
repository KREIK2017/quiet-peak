import * as T from 'three';
export type Point=[number,number];
export function surface(color:number,metalness=0){
  return new T.MeshStandardMaterial({color,flatShading:true,metalness,roughness:.48});
}
export function attach(parent:T.Object3D,geo:T.BufferGeometry,mat:T.Material,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat);
  m.position.set(x,y,z);
  m.castShadow=m.receiveShadow=true;
  parent.add(m);return m;
}
export function carved(outline:Point[],width:number,bevel=.014){
  const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)));
  return new T.ExtrudeGeometry(shape,{depth:width,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1}).translate(0,0,-width/2);
}
export function turn(profile:Point[],segments=16){
  return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),segments);
}
// A stack of elliptical sections with independent offsets and radial fluting.
export function loft(rows:[number,number,number,number][],n=16,flute=0){
  const pos:number[]=[],indices:number[]=[];
  rows.forEach(([y,rx,rz,z],j)=>{
    for(let i=0;i<n;i++){
      const angle=i*2*Math.PI/n, k=i%2?1-flute:1;
      pos.push(rx*Math.sin(angle)*k,y,z+rz*Math.cos(angle)*k);
      const a=j*n+i,b=j*n+(i+1)%n;
      if(j) indices.push(a-n,b-n,a,b-n,b,a);
    }
  });
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setIndex(indices);g.computeVertexNormals();return g;
}
export function cord(parent:T.Object3D,mat:T.Material,r:number,...points:[number,number,number][]){
  return attach(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),12,r,6,false),mat);
}
export function release(root:T.Object3D){
  const mats=new Set<T.Material>(),geos=new Set<T.BufferGeometry>();
  root.traverse(o=>{if(o instanceof T.Mesh){
    geos.add(o.geometry);
    for(const m of Array.isArray(o.material)?o.material:[o.material]) mats.add(m);
  }});
  mats.forEach(m=>m.dispose());geos.forEach(g=>g.dispose());
  root.removeFromParent();
}
