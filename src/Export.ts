import {Muxer,ArrayBufferTarget} from 'mp4-muxer';
import {t} from './i18n';
import type {GameAudio} from './audio/GameAudio';
import type {ChessScene} from './scene/ChessScene';

const fps=24,rate=48000;
const delay=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));

interface Recording {
  scene:ChessScene;
  audio:GameAudio;
  canvas:HTMLCanvasElement;
  play:()=>Promise<unknown>;
  status:(message:string)=>void;
  stopped:()=>boolean;
}

function dimensions(canvas:HTMLCanvasElement){
  const ratio=Math.min(1,1280/canvas.width,1280/canvas.height);
  return {width:2*Math.floor(canvas.width*ratio/2),height:2*Math.floor(canvas.height*ratio/2)};
}

// The simulation clock advances by one frame, regardless of how long the
// preceding draw took. Visual cues and their sounds use this same clock.
async function render(job:Recording,write:(frame:number)=>Promise<void>){
  const {scene,audio,play,stopped,status}=job;
  const mix=audio.enabled?new OfflineAudioContext(1,rate*20,rate):undefined;
  const master=mix?.createGain();
  if(master&&mix){master.gain.value=2.6;master.connect(mix.destination)}
  let count=0;
  const writer={
    time:0,
    async frame(){
      await write(count);
      writer.time=++count*1000/fps;
      if(count%4===0){
        status(t('Preparing video ·')+' '+count+' '+t('frames'));
        await delay(0);
      }
    }
  };
  if(stopped())return;
  try{
    scene.frameWriter=writer;
    audio.soundtrack=cue=>{if(mix&&master)audio.schedule(cue,mix,master,writer.time/1000)};
    await play();
    if(stopped())return;
    return {count,track:await mix?.startRendering()};
  }finally{
    scene.frameWriter=undefined;
    audio.soundtrack=undefined;
    scene.invalidate();
  }
}

async function encodeMP4(job:Recording){
  const {audio,canvas}=job;
  if(typeof VideoEncoder==='undefined'||(audio.enabled&&typeof AudioEncoder==='undefined'))return;
  const {width,height}=dimensions(canvas);
  const videoConfig={codec:'avc1.420028',width,height,bitrate:5200000,framerate:fps};
  const audioConfig={codec:'mp4a.40.2',numberOfChannels:1,sampleRate:rate,bitrate:128000};
  if(!(await VideoEncoder.isConfigSupported(videoConfig)).supported ||
    audio.enabled&&!(await AudioEncoder.isConfigSupported(audioConfig)).supported)return;
  const target=new ArrayBufferTarget();
  const mux=new Muxer({target,video:{codec:'avc',width,height,frameRate:fps},
    audio:audio.enabled?{codec:'aac',sampleRate:rate,numberOfChannels:1}:undefined,
    fastStart:'in-memory',firstTimestampBehavior:'offset'});
  let failure:unknown;
  const error=(e:unknown)=>{failure=e};
  const video=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error});
  const sound=audio.enabled?new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error}):undefined;
  try{
    video.configure(videoConfig);
    sound?.configure(audioConfig);
    const film=await render(job,async frame=>{
      if(failure)throw failure;
      const image=new VideoFrame(canvas,{timestamp:Math.round(frame*1e6/fps),duration:Math.round(1e6/fps)});
      try{video.encode(image,{keyFrame:frame%48===0})}finally{image.close()}
      if(video.encodeQueueSize>8)await video.flush();
    });
    if(!film||job.stopped())return;
    await video.flush();
    if(sound&&film.track){
      const samples=film.track.getChannelData(0);
      const total=Math.min(samples.length,film.count*rate/fps);
      for(let i=0;i<total;i+=1024){
        const data=samples.subarray(i,Math.min(i+1024,total));
        const chunk=new AudioData({format:'f32',sampleRate:rate,numberOfFrames:data.length,numberOfChannels:1,timestamp:Math.round(i*1e6/rate),data});
        try{sound.encode(chunk)}finally{chunk.close()}
      }
      await sound.flush();
    }
    if(failure)throw failure;
    mux.finalize();
    return new Blob([target.buffer],{type:'video/mp4'});
  }finally{
    if(video.state!=='closed')video.close();
    if(sound&&sound.state!=='closed')sound.close();
  }
}

function capture(canvas:HTMLCanvasElement,audio:GameAudio,track?:AudioBuffer){
  const stream=canvas.captureStream(30);
  const mix=audio.recording();
  mix?.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
  const close=()=>{mix?.close();stream.getTracks().forEach(t=>t.stop());};
  try{
    const mimeType=['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));
    if(!mimeType)throw Error('format');
    const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:6000000});
    const blocks:Blob[]=[];
    const done=new Promise<Blob|undefined>(resolve=>{
      recorder.ondataavailable=e=>{if(e.data.size)blocks.push(e.data)};
      recorder.onerror=()=>resolve(undefined);
      recorder.onstop=()=>resolve(blocks.length?new Blob(blocks,{type:mimeType}):undefined);
    });
    recorder.start();
    if(track)mix?.play(track);
    return async()=>{
      try{
        if(recorder.state!=='inactive')recorder.stop();
        return await done;
      }finally{close()}
    };
  }catch(e){close();throw e}
}

// MediaRecorder uses wall time. Cache compressed frames first so that
// rendering a complex 3D scene cannot stall the recorder or desync audio.
async function recordBuffered(job:Recording){
  if(typeof createImageBitmap==='undefined')return;
  const {scene,canvas,audio,stopped,status}=job;
  const output=document.createElement('canvas');
  const {width,height}=dimensions(canvas);
  output.width=width;output.height=height;
  const ctx=output.getContext('2d',{alpha:false,willReadFrequently:true})!;
  const frames:Blob[]=[];
  let bytes=0;
  const film=await render(job,async()=>{
    ctx.drawImage(canvas,0,0,width,height);
    const blob=await new Promise<Blob|null>(resolve=>output.toBlob(resolve,'image/jpeg',.95));
    if(!blob||(bytes+=blob.size)>64*1024*1024)throw Error('Frame buffer limit');
    frames.push(blob);
  });
  if(!film||stopped()||!frames.length)return;
  const composite=scene.onFrame;
  scene.onFrame=undefined;
  try{
    const first=await createImageBitmap(frames[0]!);
    try{ctx.drawImage(first,0,0)}finally{first.close()}
    status(t('Finishing video…'));
    const finish=capture(output,audio,film.track);
    const start=performance.now();
    try{
      for(let i=1;i<frames.length&&!stopped();i++){
        const image=await createImageBitmap(frames[i]!);
        try{
          const due=start+i*1000/fps;
          if(due>performance.now())await delay(due-performance.now());
          ctx.drawImage(image,0,0);
        }finally{image.close()}
      }
      if(!stopped())await delay(1000/fps+60);
    }catch(error){await finish();throw error}
    return await finish();
  }finally{scene.onFrame=composite}
}

export async function exportFilm(job:Recording){
  const {canvas,audio,play,status,stopped}=job;
  const failed=(e:unknown)=>{console.warn(t('Frame export unavailable'),e);return undefined};
  const mp4=await encodeMP4(job).catch(failed);
  if(mp4||stopped())return mp4;
  if(typeof MediaRecorder==='undefined'||!canvas.captureStream)return;
  const buffered=await recordBuffered(job).catch(failed);
  if(buffered||stopped())return buffered;
  status(t('Recording in real time…'));
  const finish=capture(canvas,audio);
  try{
    await play();
    if(!stopped())await delay(370);
  }catch(error){await finish();throw error}
  return await finish();
}
