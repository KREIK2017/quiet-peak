// Start and end frequency, seconds, gain, delay, waveform.
type Note = [number,number,number,number,number?,OscillatorType?];
const sounds = {
  orbit:[[210,980,.48,.04,0,'sine'],[220,1030,.48,.034,.02,'sine']],
  beam:[[320,1220,.88,.04],[644,2440,.88,.024],[400,1330,.68,.03,.19]],
  fall:[[1440,106,.95,.055,0,'sine']],
  chord:[[131,129,1,.12],[165,163,1.1,.09],[196,192,1,.08],[262,253,1,.065],[494,310,.54,.04,.05]],
  splash:[[68,200,.29,.1],[208,53,.42,.07,.07],[630,245,.29,.05,.22],[325,811,.18,.04,.34]],
  chime:[[523,525,.34,.06],[659,655,.35,.06,.09],[784,785,.42,.055,.18],[1046,1044,.58,.055,.27]],
  move:[[240,105,.11,.08]], capture:[[156,60,.16,.1]], check:[[520,620,.23,.05]],
  swing:[[270,920,.19,.035]], bonk:[[145,54,.24,.14],[640,225,.19,.05,.02]],
  draw:[[720,1150,.1,.036],[1060,620,.09,.03,.09]],
  pop:[[950,120,.2,.08,0,'sine'],[190,70,.15,.08]],
  flap:[[126,44,.22,.07],[205,85,.17,.025,.04]],
  cry:[[540,1370,.26,.045],[1370,390,.44,.05,.22]],
  siren:[[480,825,.32,.045,0,'sine'],[825,480,.32,.04,.3,'sine']],
  step:[[165,65,.09,.065],[280,90,.075,.025,.025]],
  cuffs:[[1280,950,.08,.048],[1880,1530,.12,.038,.068]],
  slam:[[125,54,.21,.115],[620,510,.16,.05],[835,795,.23,.036,.03]],
  sigh:[[330,145,.48,.045,0,'sine'],[169,78,.45,.03,.05]],
  whistle:[[880,1380,.15,.05,0,'sine'],[1380,1120,.16,.046,.16,'sine']],
  portal:[[820,68,.65,.065,0,'sine'],[440,49,.55,.045,.1]],
  gavel:[[215,78,.18,.15],[460,190,.11,.06],[160,75,.18,.04,.12]],
  clang:[[94,42,.35,.15],[430,410,.55,.055],[691,675,.42,.045],[1190,1150,.31,.025]],
  throne:[[295,295,.2,.05],[370,370,.22,.055,.16],[440,440,.39,.05,.32]]
} satisfies Record<string,Note[]>;
export type Cue=keyof typeof sounds;

export class GameAudio {
  soundtrack?: (cue:Cue)=>void;
  enabled=true;
  private context?:AudioContext;
  private master?:GainNode;

  unlock(){
    if(!this.enabled || !window.AudioContext) return;
    if(!this.context){
      this.context=new AudioContext();
      this.master=this.context.createGain();
      this.master.connect(this.context.destination);
    }
    if(this.context.state==='suspended') void this.context.resume().catch(()=>{});
  }

  recording(){
    this.unlock();
    if(!this.enabled||!this.context||!this.master)return;
    const dest=this.context.createMediaStreamDestination();
    const master=this.master;
    master.connect(dest);
    return {stream:dest.stream,close:()=>master.disconnect(dest)};
  }

  toggle(){
    this.enabled=!this.enabled;
    this.unlock();
    if(this.master && this.context)
      this.master.gain.setTargetAtTime(this.enabled?1:0,this.context.currentTime,.008);
    return this.enabled;
  }

  play(kind:Cue){
    if(this.soundtrack){this.soundtrack(kind);return}
    const ctx=this.context;
    if(!this.enabled || !ctx || !this.master || ctx.state!=='running') return;
    this.schedule(kind,ctx,this.master,ctx.currentTime);
  }
  schedule(kind:Cue,ctx:BaseAudioContext,output:AudioNode,time:number){
    const notes:Note[]=sounds[kind];
    for(const [from,to,duration,volume,delay=0,wave='triangle'] of notes){
      const start=time+delay;
      const osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.type=wave;
      osc.frequency.setValueAtTime(from,start);
      osc.frequency.exponentialRampToValueAtTime(to,start+duration);
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(volume,start+.009);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      osc.connect(gain).connect(output);
      osc.start(start);
      osc.stop(start+duration+.01);
    }
  }
}
