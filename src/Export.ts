import {Muxer,ArrayBufferTarget} from 'mp4-muxer';
import type {GameAudio} from './audio/GameAudio';
import type {ChessScene} from './scene/ChessScene';

export async function exportFilm(scene:ChessScene,audio:GameAudio,show:()=>Promise<unknown>,progress:(n:number)=>void){
  if(typeof VideoEncoder==='undefined'||typeof AudioEncoder==='undefined')return;
  const canvas=scene.canvas;
  const ratio=Math.min(1,1280/canvas.width,960/canvas.height);
  const width=2*Math.floor(canvas.width*ratio/2),height=2*Math.floor(canvas.height*ratio/2);
  const fps=24,rate=48000;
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
  const sound=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error});
  const mix=new OfflineAudioContext(1,rate*12,rate);
  const master=mix.createGain();master.gain.value=2.6;master.connect(mix.destination);
  let frame=0;
  const writer={
    time:0,
    async frame(source:HTMLCanvasElement){
      if(failure)throw failure;
      const image=new VideoFrame(source,{timestamp:Math.round(frame*1e6/fps),duration:Math.round(1e6/fps)});
      try{video.encode(image,{keyFrame:frame%48===0})}finally{image.close()}
      frame++;
      writer.time=frame*1000/fps;
      if(frame%4===0){
        progress(frame);
        await new Promise(r=>setTimeout(r,0));
      }
      if(video.encodeQueueSize>8)await video.flush();
    }
  };
  try{
    video.configure(videoConfig);
    if(audio.enabled)sound.configure(audioConfig);
    scene.frameWriter=writer;
    audio.soundtrack=cue=>audio.schedule(cue,mix,master,writer.time/1000);
    await show();
    await video.flush();
    if(audio.enabled){
      const samples=(await mix.startRendering()).getChannelData(0);
      const total=frame*rate/fps;
      for(let i=0;i<total;i+=1024){
        const data=samples.subarray(i,Math.min(i+1024,total));
        const chunk=new AudioData({format:'f32',sampleRate:rate,numberOfFrames:data.length,numberOfChannels:1,timestamp:Math.round(i*1e6/rate),data});
        sound.encode(chunk);chunk.close();
      }
      await sound.flush();
    }
    if(failure)throw failure;
    mux.finalize();
    return new Blob([target.buffer],{type:'video/mp4'});
  }finally{
    scene.frameWriter=undefined;
    audio.soundtrack=undefined;
    if(video.state!=='closed')video.close();
    if(sound.state!=='closed')sound.close();
    window.dispatchEvent(new Event('resize'));
  }
}
