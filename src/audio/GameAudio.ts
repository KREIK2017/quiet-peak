// Start and end frequency, seconds, gain, delay, waveform.
type Note = [number,number,number,number,number?,OscillatorType?];
const sounds = {
  hoof:[[183,86,.092,.103],[421,258,.068,.046],[147,76,.112,.085,.064],[362,228,.072,.036,.066]],
  slap:[[690,153,.062,.053],[248,78,.167,.112,.008],[162,85,.11,.038,.113]],
  referee:[[1720,2100,.281,.036,0,'sine'],[1751,2127,.272,.03,.002,'sine'],[3610,4120,.192,.011,.026,'sine']],
  snort:[[116,61,.346,.083],[152,89,.309,.031,.072]],
  thunder:[[127,28,.76,.121],[64,32,1.15,.095,.077],[97,38,.865,.068,.242]],
  choir:[[330,330,1.48,.026],[440,441,1.67,.035],[554,555,1.59,.03,.04],[659,662,1.33,.028,.14],[880,884,1.16,.019,.24]],
  abyss:[[110,82,1.72,.045],[165,123,1.64,.045,.02],[218,166,1.46,.025,.06],[331,247,1.52,.022,.09]],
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

// Centre frequency, bandwidth (Q), duration, level, delay and attack time.
type Texture=[number,number,number,number,number?,number?];
const textures:Partial<Record<Cue,Texture[]>>={
  step:[[490,.86,.066,.094]],
  hoof:[[1070,1.6,.062,.195],[710,1.43,.08,.146,.065]],
  slap:[[1800,.61,.082,.29],[3920,.91,.047,.155,.014],[1130,.89,.137,.053,.105]],
  swing:[[985,.79,.193,.112,0,.112]],
  snort:[[507,1.25,.25,.19,0,.048],[780,1.39,.328,.13,.087,.063]],
  referee:[[2650,.91,.226,.069]],
  bonk:[[732,1.28,.136,.171],[1630,1.18,.065,.123,.007]],
  slam:[[196,.83,.31,.217],[956,.67,.168,.126,.008]],
  thunder:[[1659,.62,.192,.128],[479,.68,.513,.219,.024],[136,.76,1.16,.36,.073,.052],[212,1.06,.828,.216,.28,.112]],
  choir:[[2470,.61,1.43,.021,0,.46]],
  abyss:[[327,.72,1.64,.144,0,.53]]
};

const noiseBuffers=new WeakMap<BaseAudioContext,AudioBuffer>();
function noise(ctx:BaseAudioContext){
  let buffer=noiseBuffers.get(ctx);
  if(!buffer){
    buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const data=buffer.getChannelData(0);
    let seed=73517;
    for(let i=0;i<data.length;i++){
      seed=Math.imul(seed,1664525)+1013904223|0;
      data[i]=seed/2147483648;
    }
    noiseBuffers.set(ctx,buffer);
  }
  return buffer;
}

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
    const context=this.context;
    let source:AudioBufferSourceNode|undefined;
    return {
      stream:dest.stream,
      play(buffer:AudioBuffer){
        source=context.createBufferSource();
        source.buffer=buffer;
        source.connect(dest);
        source.start();
      },
      close(){source?.stop();source?.disconnect();master.disconnect(dest)}
    };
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
    for(const [hz,q,duration,level,delay=0,attack=.003] of textures[kind]??[]){
      const start=time+delay;
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      source.buffer=noise(ctx);
      filter.type='bandpass';
      filter.frequency.value=hz;
      filter.Q.value=q;
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(level,start+attack);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      source.connect(filter).connect(gain).connect(output);
      source.start(start,delay,duration);
    }
    const notes:Note[]=sounds[kind];
    const swell=kind==='choir'||kind==='abyss';
    for(const [from,to,duration,volume,delay=0,wave='triangle'] of notes){
      const start=time+delay;
      const osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.type=wave;
      osc.frequency.setValueAtTime(from,start);
      osc.frequency.exponentialRampToValueAtTime(to,start+duration);
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(volume,start+(swell?.312:.008));
      if(swell||kind==='referee')gain.gain.setValueAtTime(volume*.93,start+duration*.62);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      osc.connect(gain).connect(output);
      osc.start(start);
      osc.stop(start+duration+.01);
    }
  }
}
