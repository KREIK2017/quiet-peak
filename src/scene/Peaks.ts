import * as THREE from 'three';

// A seamless cylindrical panorama. One turn of the camera scrolls one texture.
export function peaks(night:boolean){
  const canvas=document.createElement('canvas');
  const w=canvas.width=4096,h=canvas.height=1024;
  const c=canvas.getContext('2d')!;
  const sky=c.createLinearGradient(0,0,0,380);
  sky.addColorStop(0,night?'#192847':'#779bb4');
  sky.addColorStop(.33,night?'#805f87':'#ffb688');
  sky.addColorStop(.56,night?'#bd8b95':'#ffdfb4');
  sky.addColorStop(1,night?'#566487':'#adbdcb');
  c.fillStyle=sky; c.fillRect(0,0,w,h);
  function polygon(fill:string,...p:number[]){
    c.beginPath(); c.moveTo(p[0]!,p[1]!);
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i]!,p[i+1]!);
    c.closePath(); c.fillStyle=fill; c.fill();
  }
  const layers=night?
    [['#976e89','#635879'],['#645779','#38466b'],['#425777','#203755'],['#29425a','#132941']]:
    [['#e3ac98','#a48692'],['#c28f83','#766f86'],['#848597','#465e76'],['#536f78','#2b495c']];
  layers.forEach(([light,dark],layer)=>{
    const count=26-4*layer, step=w/count, bottom=365+layer*92;
    for(let i=-2;i<=count+1;i++){
      const n=(i+count)%count;
      const x=(i+.18*Math.sin(n*4.8))*step;
      const y=179+layer*90+58*Math.sin(n*2.7+layer)+29*Math.cos(n*5.7);
      const tip=x+step*(.46+.22*Math.cos(n*3.71));
      polygon(dark!,x-step*.72,bottom,tip,y,x+step*1.65,bottom);
      polygon(light!,x-step*.72,bottom,tip,y,x+step*.25,y+65,x+step*.43,y+88,x-step*.12,bottom);
      polygon(light!,tip,y,x+step*.9,y+(bottom-y)*.4,x+step*.61,y+43);
      if(layer<2 && y<210) polygon(night?'#c5a4b8':'#ffe5cf',tip,y,tip+step*.22,y+(bottom-y)*.20,tip+4,y+19,tip-10,y+35,tip-8,y+21,tip-step*.32,y+(bottom-y)*.27);
    }
    const haze=c.createLinearGradient(0,bottom-112,0,bottom);
    haze.addColorStop(0,'transparent');
    haze.addColorStop(1,night?'#526188':'#b0c1c9');
    c.fillStyle=haze; c.fillRect(0,bottom-112,w,h);
  });
  for(let i=-1;i<=257;i++){
    const n=(i+256)%256;
    const x=i*16,base=560+57*Math.sin(n*Math.PI/16)+28*Math.cos(n*Math.PI/8);
    const size=35+65*Math.pow(Math.sin(n*2.12),4);
    for(let j=0;j<3;j++){
      const y=base-size+j*size*.23,r=size*(.1+.043*j);
      polygon(night?'#112638':'#223e4b',x,y,x-r,y+size*.58,x+r,y+size*.58);
    }
    c.fillRect(x-8,base-3,16,h);
  }
  const map=new THREE.CanvasTexture(canvas);
  map.wrapS=THREE.RepeatWrapping;
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}
