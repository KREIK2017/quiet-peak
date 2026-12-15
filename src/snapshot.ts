import {t} from './i18n';
import type {ChessScene} from './scene/ChessScene';
import {inTelegram} from './telegram';

async function brandedPng(canvas:HTMLCanvasElement){
  const {width:w,height:h}=canvas;
  const ctx=canvas.getContext('2d')!;
  const size=Math.round(Math.min(w*.039,h*.034));
  const font='650 '+size+'px "Inter Variable", sans-serif';
  const logo=new Image();
  logo.src='./favicon.svg';
  const title='Funny Chess';
  await Promise.all([logo.decode(),document.fonts.load(font,title).catch(()=>[])]);
  const fade=ctx.createLinearGradient(0,h-size*3.6,0,h);
  fade.addColorStop(0,'rgba(0,0,0,0)');
  fade.addColorStop(1,'rgba(0,0,0,.58)');
  ctx.fillStyle=fade;
  ctx.fillRect(0,h-size*3.6,w,size*3.6);
  ctx.font=font;
  const mark=Math.round(size*1.35);
  const x=Math.round((w-mark-size*.3-ctx.measureText(title).width)/2);
  const y=Math.round(h-size*1.3);
  ctx.globalAlpha=.91;
  ctx.shadowColor='rgba(0,0,0,.65)';
  ctx.shadowBlur=size*.22;
  ctx.drawImage(logo,x,y-mark/2,mark,mark);
  ctx.fillStyle='#fff';
  ctx.textBaseline='middle';
  ctx.fillText(title,x+mark+size*.3,y+size*.06);
  return new Promise<Blob>((resolve,reject)=>canvas.toBlob(
    blob=>blob?resolve(blob):reject(new Error('PNG export failed')),'image/png'));
}

function save(blob:Blob){
  const file=new File([blob],'funny-chess-'+Date.now()+'.png',{type:'image/png'});
  const url=URL.createObjectURL(file);
  const link=document.createElement('a');
  link.href=url;
  link.download=file.name;
  if(!inTelegram){
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),60000);
    return;
  }
  // Some embedded browsers cannot download blob URLs. Keep the image accessible.
  const preview=document.createElement('dialog');
  preview.className='modal-card snapshot-preview';
  preview.setAttribute('aria-label',t('PNG screenshot'));
  const img=new Image();
  img.src=url;img.alt=t('Funny Chess screenshot');
  const close=document.createElement('button');
  close.textContent=t('Close');
  close.onclick=()=>preview.close();
  link.textContent=t('Download PNG');
  preview.append(img,link);
  if(navigator.canShare?.({files:[file]})){
    const share=document.createElement('button');
    share.textContent=t('Share');
    share.onclick=async()=>{
      try{await navigator.share({files:[file]});}
      catch(e){if(!(e instanceof DOMException && e.name==='AbortError'))share.hidden=true;}
    };
    preview.append(share);
  }
  preview.append(close);
  preview.onclose=()=>{preview.remove();URL.revokeObjectURL(url);};
  document.body.append(preview);
  preview.showModal();
}

export function bindSnapshots(scene:ChessScene,notify:(message:string)=>void){
  for(const button of document.querySelectorAll<HTMLButtonElement>('[data-snapshot]')){
    button.onclick=async()=>{
      if(scene.frameWriter)return;
      try{save(await brandedPng(scene.snapshot()));}
      catch{notify(t('Could not save the PNG. Try again.'));}
    };
  }
}
