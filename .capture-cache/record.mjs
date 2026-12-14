import {chromium} from 'playwright';
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const ff='.capture-cache/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe';
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:1620,height:720}});
 page.on('pageerror',console.error);
 let i=0;
 await page.exposeFunction('saveFrame',data=>{
   writeFileSync('.capture-cache/f'+String(i++).padStart(3,'0')+'.jpg',Buffer.from(data.split(',')[1],'base64'));
   if(i%30===0)console.log(i);
 });
 await page.goto('http://127.0.0.1:5173/?testMode=1',{timeout:15000});
 const audio=await page.evaluate(async()=>{
   const {ChessScene}=await import(performance.getEntriesByType('resource').filter(e=>e.name.includes('ChessScene')).at(-1).name);
   const mix=new OfflineAudioContext(1,48000*7,48000);
   const master=mix.createGain();master.gain.value=2.8;master.connect(mix.destination);
   let time=0,frame=0;
   window.requestAnimationFrame=()=>0;
   ChessScene.prototype.tween=async function(ms,update,cues=[]){
     const ctx={state:'running',createGain:()=>mix.createGain(),createOscillator:()=>mix.createOscillator()};
     this.audio.context=ctx;this.audio.master=master;
     for(const [t,name] of cues){ctx.currentTime=time+t*ms/1000;this.audio.play(name)}
     const duration=ms/1000;
     while(frame/30<time+duration){
       update((frame/30-time)/duration);
       this.animate();
       await window.saveFrame(this.renderer.domElement.toDataURL('image/jpeg',.97));
       frame++;
     }
     update(1);time+=duration;
   };
   await window.__quietPeakTest.victory('w');
   const data=(await mix.startRendering()).getChannelData(0);
   let raw='';const bytes=new Uint8Array(data.buffer);
   for(let j=0;j<bytes.length;j+=8192)raw+=String.fromCharCode(...bytes.subarray(j,j+8192));
   return btoa(raw);
 });
 writeFileSync('.capture-cache/audio.raw',Buffer.from(audio,'base64'));
} finally {await browser.close()}
execFileSync(ff,['-loglevel','error','-y','-framerate','30','-i','.capture-cache/f%03d.jpg','-f','f32le','-ar','48000','-ac','1','-i','.capture-cache/audio.raw','-vf','fade=t=out:st=5.88:d=0.28','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart','artifacts/black-king.mp4'],{stdio:'inherit'});

