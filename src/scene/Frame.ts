import * as T from 'three';
import {attach,carved,surface} from './Carving';

// Four mitred rails, each with its own grain direction and engraved coordinates.
export function walnut(board:T.Group){
  const font='700 62px "Inter Variable", sans-serif';
  const loaded=document.fonts.load(font,'ABCDEFGH12345678');
  for(let i=0;i<4;i++){
    const c=document.createElement('canvas');c.width=2048;c.height=128;
    const ctx=c.getContext('2d')!;
    const shade=ctx.createLinearGradient(0,0,0,128);
    for(const [k,col] of [[0,'#3b1b16'],[.11,'#aa6541'],[.42,'#79422a'],[.8,'#5d301e'],[1,'#371d17']] as const)
      shade.addColorStop(k,col);
    ctx.fillStyle=shade;ctx.fillRect(0,0,2048,128);
    for(let n=0;n<100;n++){
      ctx.strokeStyle=n%3?'#3a160d48':'#f4af6c33';
      ctx.lineWidth=.6+1.3*(n%5)/5;
      ctx.beginPath();
      for(let x=0;x<=2048;x+=4){
        const y=n*1.35+6*Math.sin(x*.006+i+n*.024)+2*Math.cos(x*.018+n*.07);
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const drawCoordinates=()=>{
      ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#ffe2a2';
      const letters=['ABCDEFGH','12345678','HGFEDCBA','87654321'][i]!;
      for(let j=0;j<8;j++)ctx.fillText(letters[j]!,1024+(j-3.5)*2048/9.25,65);
      map.needsUpdate=true;
    };
    void loaded.then(drawCoordinates,drawCoordinates);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute([-4.18,0,4.18,4.18,0,4.18,4.625,0,4.625,-4.625,0,4.625],3));
    geo.setAttribute('uv',new T.Float32BufferAttribute([.048,1,.952,1,1,0,0,0],2));
    geo.setIndex([0,2,1,0,3,2]);geo.computeVertexNormals();
    const rail=attach(board,geo,new T.MeshStandardMaterial({map,roughness:.55}),0,-.008);
    rail.rotation.y=i*Math.PI/2;
    const edge=attach(board,carved([[-4.62,-.09],[4.62,-.09],[4.62,-.028],[4.57,0],[-4.57,0],[-4.62,-.028]],.04,.008),surface(0x995834));
    edge.rotation.y=i*Math.PI/2;
    edge.translateZ(4.62);edge.position.y=-.018;
  }
}
