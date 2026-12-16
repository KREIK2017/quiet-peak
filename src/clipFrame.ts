import {notation,type Highlight} from './game/highlights';

export const formats={
  '16:9':[1280,720],
  '9:16':[720,1280],
  '1:1':[960,960],
} as const;
export type Format=keyof typeof formats;

// Draw a single transparent title strip, then composite it onto the
// rendered frames for both WebCodecs and real-time recording.
export async function clipFrame(scene:HTMLCanvasElement,clip:Highlight){
  const {width,height}=scene;
  const output=document.createElement('canvas');
  output.width=width;
  output.height=height;
  const pixels=output.getContext('2d',{alpha:false})!;
  const strip=document.createElement('canvas');
  strip.width=width;
  strip.height=Math.round(Math.min(width,height)*.16);
  const g=strip.getContext('2d')!;
  const font='650 '+Math.round(strip.height*.22)+'px "Inter Variable", sans-serif';
  const icon=new Image();
  icon.src='./favicon.svg';
  await Promise.all([icon.decode(),document.fonts.load(font,'Funny Chess').catch(()=>[])]);
  const fade=g.createLinearGradient(0,0,0,strip.height);
  fade.addColorStop(0,'rgba(0,0,0,0)');
  fade.addColorStop(1,'rgba(0,0,0,.79)');
  g.fillStyle=fade;
  g.fillRect(0,0,width,strip.height);
  const y=strip.height*.63,mark=strip.height*.34,pad=width*.045;
  g.drawImage(icon,pad,y-mark/2,mark,mark);
  g.font=font;
  g.textBaseline='middle';
  g.fillStyle='#fff';
  g.fillText('Funny Chess',pad+mark*1.28,y);
  g.textAlign='right';
  g.fillStyle='#ffcb85';
  g.fillText(notation(clip),width-pad,y);
  g.font='500 '+Math.round(strip.height*.14)+'px "Inter Variable", sans-serif';
  g.textAlign='center';
  g.fillStyle='#eee';
  g.fillText('funny-chess.pp.ua',width/2,y);
  return {
    output,
    composite(source:HTMLCanvasElement){
      pixels.drawImage(source,0,0,width,height);
      pixels.drawImage(strip,0,height-strip.height);
    }
  };
}
