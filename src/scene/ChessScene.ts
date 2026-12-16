import type {Highlight} from '../game/highlights';
import {idleBeat} from '../game/reactions';
import {t} from '../i18n';
import * as THREE from 'three';
import {walnut} from './Frame';
import { courtroom } from './Court';
import { officer } from './Patrol';
import { peaks } from './Peaks';
import type { GameAudio,Cue } from '../audio/GameAudio';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Chess,type Color,type PieceSymbol,type Square } from 'chess.js';
import {figure,facing,expression,type Mood} from './Figures';
import {buildAct,isSignature,signatures,specials,type Exit,type Special,type Signature} from './Acts';
import {directDuel} from './Director';
import {mountKnight,shortTurn} from './Gallop';
import {release,carved,cord,surface} from './Carving';
import { FILES, isLightSquare, squareToWorld, worldToSquare } from '../game/coordinates';

type SelectHandler = (square: Square) => void;
type BonusExit=Exclude<Exit,Signature|'pistol'>;

const PALETTE = {
  light: 0xc7a77b, dark: 0x526e68, frame: 0x493029, ivory: 0xfff1d2,
  slate: 0x202c40, brass: 0xcd9651, sky: 0x879eac,
};

export class ChessScene {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(36, 1, 0.3, 80);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls: OrbitControls;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly boardMeshes = new Map<Square, THREE.Mesh>();
  private readonly pieces = new Map<Square, THREE.Group>();
  private readonly actors=new Map<THREE.Group,ReturnType<typeof expression>>();
  private readonly pool=new Map<string,THREE.Group[]>();
  private idle=0;
  private positionSince=0;
  private celebration=0;
  private checked:Square|null=null;
  cinema=false;
  motion:'full'|'fast'|'moves'|'off'='full';
  reactions=true;
  drama=true;
  private danger=new Map<Square,number>();
  private checkFrom=0;
  finales=true;
  private skipping=false;
  // A reel may chain a capture, a reaction and a finale. Stop all three
  // together while allowing each scene's existing cleanup to run.
  setCinemaStop(stop:boolean){
    if(!this.cinema)return;
    this.skipping=stop;
    if(stop)this.advance?.(performance.now());
  }
  get motionOff(){return !this.cinema && (this.motion==='off'||this.reduced.matches)}
  get fullScenes(){return this.cinema || (!this.motionOff && this.motion!=='moves')}
  skip(){if(!this.cinema && this.filming){this.skipping=true;this.advance?.(performance.now())}}
  frameWriter?:{time:number,frame:(canvas:HTMLCanvasElement)=>Promise<void>};
  private still?:THREE.Group;
  private stillDuel?:()=>void;
  private replaying=false;
  private get studio(){return this.cinema&&!this.replaying}
  private filmSize?:readonly [number,number];
  onFrame?:(source:HTMLCanvasElement)=>void;

  setFilmSize(size?:readonly [number,number]){
    this.filmSize=size;
    this.canvas.style.objectFit=size?'contain':'';
    this.resize();
  }
  get canvas(){return this.renderer.domElement;}
  snapshot(){
    const image=document.createElement('canvas');
    image.width=this.canvas.width;
    image.height=this.canvas.height;
    // Copy immediately after rendering, before WebGL clears the drawing buffer.
    this.renderer.render(this.scene,this.camera);
    image.getContext('2d')!.drawImage(this.canvas,0,0);
    return image;
  }
  private readonly root = new THREE.Group();
  private readonly decor = new THREE.Group();
  private readonly effects = new THREE.Group();
  private readonly skies={sunset:peaks(false),blue:peaks(true)};
  private readonly look=new THREE.Vector3();
  private animationFrame = 0;
  covered?:()=>boolean;
  private dirty=true;
  invalidate=()=>{this.dirty=true};
  private playerColor: Color = 'w';
  private handler: SelectHandler | null = null;
  private selected: Square | null = null;
  private legal = new Set<Square>();
  private lastMove: [Square, Square] | null = null;

  constructor(private readonly mount: HTMLElement,private readonly audio:GameAudio) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.id = 'chess-canvas';
    this.renderer.domElement.tabIndex = 0;
    this.renderer.domElement.setAttribute('aria-label', t('3D chessboard. Select a piece, then a destination square.'));
    mount.append(this.renderer.domElement);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.addEventListener('change',this.invalidate);
    this.controls.enableDamping = true;
    this.controls.enablePan = false;
    this.controls.minDistance = 9;
    this.controls.maxDistance = 60;
    this.controls.minPolarAngle = 0.35;
    this.controls.maxPolarAngle = 1.28;
    this.controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
    this.controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
    this.camera.position.set(7.7, 9.5, 10.4);
    this.controls.target.set(0, 0.25, 0);
    this.scene.add(this.root, this.decor, this.effects);
    this.createEnvironment();
    this.createBoard();
    this.bindInput();
    this.resize();
    this.resetCamera();
    new ResizeObserver(() => this.resize()).observe(mount);
    this.animate();
  }

  onSelect(handler: SelectHandler): void { this.handler = handler; }
  setPlayerColor(color: Color): void { this.playerColor = color; this.resetCamera(); }

  private createEnvironment(): void {
    this.scene.background=this.skies.sunset;
    this.scene.fog = new THREE.Fog(0x879eac, 18, 45);
    const rimLight=new THREE.DirectionalLight(0xb8dbff,1.66);
    rimLight.position.set(4,6,-5);this.scene.add(rimLight);
    const hemi = new THREE.HemisphereLight(0xb9d3dc, 0x26313b, 1.65);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffc98d, 3.2);
    sun.position.set(-7, 12, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(innerWidth < 700 ? 1024 : 2048, innerWidth < 700 ? 1024 : 2048);
    sun.shadow.camera.left = -7; sun.shadow.camera.right = 7; sun.shadow.camera.top = 7; sun.shadow.camera.bottom = -7;
    sun.shadow.camera.near = 2; sun.shadow.camera.far = 28;
    sun.shadow.bias = -0.00045; sun.shadow.normalBias = 0.025;
    this.scene.add(sun);

    const stone = new THREE.Mesh(
      new THREE.BoxGeometry(10.08,.55,10.08),
      new THREE.MeshStandardMaterial({ color: 0x59666b, roughness: 0.92 }),
    );
    stone.position.y = -0.55; stone.receiveShadow = true; this.decor.add(stone);
  }

  private createBoard(): void {
    walnut(this.root);
    const frameMat = new THREE.MeshStandardMaterial({ color: PALETTE.frame, roughness: 0.62 });
    const brassMat = new THREE.MeshStandardMaterial({ color: PALETTE.brass, roughness: 0.3, metalness: 0.85 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(9.25, 0.38, 9.25), frameMat);
    base.position.y = -0.23; base.castShadow = true; base.receiveShadow = true; this.root.add(base);
    for(let i=0;i<4;i++){
      const side=new THREE.Group();side.rotation.y=i*Math.PI/2;this.root.add(side);
      const brass=surface(0xdca862,.32);
      for(const z of [4.23,4.52]){
        cord(side,brass,.012,[-z,.001,z],[0,.001,z],[z,.001,z]);
      }
      const deco=new THREE.Mesh(carved([[-.16,0],[0,.16],[.16,0],[0,-.16]],.018,.006),brass);
      deco.rotation.x=-Math.PI/2;deco.position.set(4.375,.008,4.375);side.add(deco);
    }
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(8.36, 0.07, 8.36), brassMat);
    inlay.position.y = 0.002; inlay.receiveShadow = true; this.root.add(inlay);
    for (let file = 0; file < 8; file += 1) {
      for (let rank = 1; rank <= 8; rank += 1) {
        const square = `${FILES[file]}${rank}` as Square;
        const material = new THREE.MeshStandardMaterial({
          color: isLightSquare(square) ? PALETTE.light : PALETTE.dark,
          roughness: isLightSquare(square) ? 0.58 : 0.72,
          emissive: 0x000000,
        });
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.995, 0.11, 0.995), material);
        const { x, z } = squareToWorld(square); mesh.position.set(x, 0.055, z);
        mesh.receiveShadow = true; mesh.userData.square = square;
        this.boardMeshes.set(square, mesh); this.root.add(mesh);
      }
    }
  }

  sync(game: Chess): void {
    this.invalidate();
    this.stillDuel?.();this.stillDuel=undefined;
    if(this.still){release(this.still);this.still=undefined}
    this.effects.clear();
    for(const piece of this.pieces.values()){
      piece.removeFromParent();
      const spare=this.pool.get(piece.userData.key)??[];
      spare.push(piece);this.pool.set(piece.userData.key,spare);
    }
    this.pieces.clear();
    this.checked=null;
    this.danger.clear();
    this.positionSince=this.idle=performance.now();
    const inCheck=game.inCheck();
    for (let file = 0; file < 8; file += 1) {
      for (let rank = 1; rank <= 8; rank += 1) {
        const square = `${FILES[file]}${rank}` as Square;
        const piece = game.get(square);
        if (!piece) continue;
        const key=piece.color+piece.type;
        const model=this.pool.get(key)?.pop()??figure(piece.type,piece.color);
        if(!this.actors.has(model))this.actors.set(model,expression(model,piece.type,file+rank*8));
        model.scale.setScalar(.92);model.visible=true;model.userData.key=key;
        model.userData.mood=null;
        if(inCheck && piece.type==='k' && piece.color===game.turn()){
          this.checked=square;
          const source=game.attackers(square,piece.color==='w'?'b':'w')[0];
          if(source)this.checkFrom=this.bearing(square,source);
        }
        const { x, z } = squareToWorld(square);
        model.position.set(x, 0.11, z);
        model.rotation.set(0,facing(x,z),0,'XYZ');
        model.userData.square = square; model.userData.type = piece.type;
        model.traverse((child) => { child.userData.pieceRoot = model; });
        this.pieces.set(square, model); this.root.add(model);
      }
    }
  }

  private createPiece(type:PieceSymbol,color:Color){return figure(type,color);}

  private bearing(square:Square,other:Square){
    const a=squareToWorld(square),b=squareToWorld(other);
    return Math.atan2(b.x-a.x,b.z-a.z);
  }

  noticeThreats(game:Chess){
    if(!this.drama||this.motionOff)return;
    const us=game.turn(),them=us==='w'?'b':'w';
    for(const [sq,p] of this.pieces){
      if(p.userData.color!==us||p.userData.type==='k')continue;
      const attacker=game.attackers(sq,them)[0];
      if(attacker)this.danger.set(sq,this.bearing(sq,attacker));
    }
  }

  private emote(now:number){
    const board=!this.filming&&!this.advance&&!this.cinema&&!this.frameWriter;
    const elapsed=(now-this.positionSince)/1000;
    const waiting=(now-this.idle)/1000;
    const time=this.motionOff || (board&&!this.reactions) || (this.cinema&&!this.advance&&!this.filming&&!this.frameWriter)?0:now/1000;
    let index=0;
    const count=this.pieces.size;
    for(const [sq,p] of this.pieces){
      if(!p.parent||!p.visible)continue;
      const slot=index++;
      const actor=this.actors.get(p);
      if(!board){actor?.(time,p.userData.mood??'idle');continue;}
      const base=facing(p.position.x,p.position.z);
      let yaw=base,lean=0,roll=0,gaze=0,lift=0;
      let mood:Mood='idle';
      const danger=this.drama&&!this.motionOff?this.danger.get(sq):undefined;
      const beat=time?idleBeat(waiting,slot,count):0;
      if(this.checked===sq&&time){
        mood='check';
        const scan=Math.sin(elapsed*6)*.38;
        gaze=Math.sin(elapsed*6+.68);
        yaw=shortTurn(base,this.checkFrom,THREE.MathUtils.smoothstep(elapsed,0,.35))+scan;
        roll=.04*Math.sin(elapsed*24);
      }else if(this.selected===sq)mood='alert';
      else if(this.legal.has(sq))mood='shock';
      else if(danger!==undefined&&elapsed<2.8){
        mood='wary';
        const turn=THREE.MathUtils.smoothstep(elapsed,.12,.66)*(1-THREE.MathUtils.smoothstep(elapsed,2,2.8));
        yaw=shortTurn(base,danger,turn);
        gaze=Math.sin(danger-yaw)*Math.min(1,elapsed*9);
        lean=-.084*turn;
      }else if(time&&this.lastMove?.[1]===sq&&now<this.celebration){
        mood='happy';lift=.084*Math.abs(Math.sin((this.celebration-now)*.009));
      }else if(beat>0){
        const type=p.userData.type;
        if(type==='n'){lean=beat*(.14+.07*Math.sin(waiting*13));}
        else if(type==='p'){lean=-beat*.15;if(beat>.25)mood='yawn';}
        else if(type==='r'||type==='b'){yaw+=beat*(slot%2?-.69:.69);roll=.06*beat;}
        else{lean=beat*.16;if(beat>.4)mood='sleep';}
      }
      actor?.(time,mood,gaze);
      p.rotation.set(lean,yaw,roll,'YXZ');
      p.position.y=.11+lift+Math.abs(lean)*.22;
    }
  }

  async disbelief(square:Square,play=true){
    const queen=this.pieces.get(square);
    if(!queen||(!this.cinema&&(!this.fullScenes||!this.drama)))return;
    const origin=queen.position.clone(),original=queen.rotation.clone();
    const center=origin.clone().add(new THREE.Vector3(0,.66,0));
    const axis=this.direction().setY(.33).normalize();
    const offset=axis.clone().multiplyScalar(Math.max(2.42,1.63/this.camera.aspect));
    const front=Math.atan2(axis.x,axis.z);
    const start=this.studio?front-1.28:original.y;
    const blockers=new Map<THREE.Group,number>();
    for(const piece of this.pieces.values()){
      const delta=piece.position.clone().sub(origin);
      const depth=delta.x*axis.x+delta.z*axis.z;
      const side=Math.abs(delta.x*axis.z-delta.z*axis.x);
      if(depth>.2&&depth<offset.length()+.5&&side<.72)blockers.set(piece,piece.position.y);
    }
    const clear=(amount:number)=>blockers.forEach((y,piece)=>{piece.position.y=y-1.65*amount});
    const neighbor=[...this.pieces.values()].find(p=>p.userData.type==='p' &&
      p.userData.color===queen.userData.color && !blockers.has(p) && p.position.distanceTo(origin)<1.45);
    const plate=neighbor?.getObjectByName('shield');
    const rest=plate && neighbor?{
      position:plate.position.clone(),rotation:plate.rotation.clone(),yaw:neighbor.rotation.y
    }:undefined;
    const witness=(amount:number,cover:number)=>{
      if(!neighbor||!plate||!rest)return;
      const glance=this.bearing(neighbor.userData.square,square);
      const yaw=shortTurn(front,glance,.34);
      neighbor.rotation.y=shortTurn(rest.yaw,yaw,amount);
      neighbor.userData.mood=cover>.6?'brace':amount>.1?'shock':null;
      plate.position.copy(rest.position);
      plate.position.x-=.167*cover;
      plate.position.y+=.326*cover;
      plate.position.z+=.116*cover+.084*Math.sin(cover*Math.PI);
      plate.rotation.copy(rest.rotation);
      plate.rotation.y-=.46*cover;
      plate.rotation.z+=.17*cover;
    };
    const pose=(t:number)=>{
      witness(THREE.MathUtils.smoothstep(t,0,.24),THREE.MathUtils.smoothstep(t,.39,.57));
      const turn=THREE.MathUtils.smoothstep(t,.12,.48);
      const sigh=THREE.MathUtils.smoothstep(t,.64,.78);
      const shake=Math.sin((t-.72)*31)*Math.sin(Math.PI*THREE.MathUtils.clamp((t-.72)/.28,0,1));
      queen.rotation.set(-.19*turn+.14*sigh,shortTurn(start,front,turn)+.115*shake,-.075*turn,'YXZ');
      queen.position.y=origin.y+.049*turn-.031*sigh;
      queen.userData.mood=t<.18?'shock':t<.29?'brace':t<.66?'judge':t<.74?'sleep':'judge';
    };
    if(this.studio){
      this.controls.minDistance=1;
      this.controls.minPolarAngle=.14;
      this.controls.maxPolarAngle=1.6;
      this.controls.target.copy(center);
      this.view(center,offset);
      this.controls.update();
      pose(play?0:.58);
      if(!play){this.stillDuel=()=>witness(0,0);return;}
    }
    try{
      await this.film(async()=>{
        const zoom=this.dolly(this.controls.target,center,center.clone().add(offset));
        await this.tween(this.studio?2850:2170,t=>{
          const u=THREE.MathUtils.smoothstep(t,0,.34);
          clear(THREE.MathUtils.smoothstep(t,.04,.24));
          zoom(u);
          pose(t);
        },[[.05,'pop'],[.668,'sigh']]);
      },u=>{
        clear(1-u);
        witness(1-u,1-u);
        queen.rotation.y=shortTurn(front,original.y,u);
        queen.rotation.x=-.05*(1-u);
        queen.rotation.z=-.075*(1-u);
        queen.position.y=origin.y+.018*(1-u);
      },center);
    }finally{
      clear(0);
      witness(0,0);
      if(!this.studio){
        queen.rotation.copy(original);
        queen.position.copy(origin);
        queen.userData.mood=null;
      }
    }
  }

  // Rebuild only the rendering scene. No moves are sent to the game,
  // the engine or the room while watching or exporting a clip.
  async replay(clip:Highlight,play=true){
    const {move,kind,queen}=clip;
    this.replaying=true;
    try{
      this.resetCamera();
      this.sync(new Chess(move.before));
      this.setHighlights(move.from,[move.to],null);
      if(!play)return;
      await this.tween(460,()=>{});
      if(this.skipping)return;
      this.setHighlights(null,[],null);
      if(clip.exit){
        await this.animateCapture(move.from,move.to,move.color,move.isEnPassant(),clip.exit);
      }else{
        if(move.captured){
          const victim=this.pieces.get(move.isEnPassant()?`${move.to[0]}${move.from[1]}` as Square:move.to);
          if(victim)victim.visible=false;
        }
        await this.animateMove(move.from,move.to);
      }
      if(this.skipping)return;
      this.sync(new Chess(move.after));
      this.setHighlights(null,[],[move.from,move.to]);
      this.audio.play(move.captured?'capture':/[+#]$/.test(move.san)?'check':'move');
      if(queen)await this.disbelief(queen);
      if(kind==='court'||kind==='throne'){
        await this.tween(440,()=>{});
        if(this.skipping)return;
        await this.playVictory(move.color);
      }
      await this.tween(730,()=>{});
    }finally{this.replaying=false}
  }

  preview(kind:Exit|'disbelief'|'court'|'throne'|'move'|'jump'|'emotions',color:Color,piece:PieceSymbol,play=true){
    const demo=new Chess();
    if(kind==='disbelief'){
      demo.clear();
      demo.put({type:'q',color},'e4');
      demo.put({type:'p',color},color==='w'?'d4':'f4');
      this.sync(demo);this.setHighlights(null,[],null);
      return this.disbelief('e4',play);
    }
    const jumpEnd:Square=color==='w'?'f6':'f2';
    const hero=(Object.keys(signatures) as PieceSymbol[]).find(key=>signatures[key]===kind);
    const from:Square=kind==='gallop'?(color==='w'?'d3':'d7'):
      kind==='shield'||kind==='whistle'?(color==='w'?'d4':'d6'):'e4';
    if(kind!=='court'&&kind!=='throne'){
      demo.clear();
      demo.put({type:hero??(kind==='jump'?'n':kind==='move'?'p':kind==='emotions'?piece:'r'),color},from);
      if(kind!=='jump'&&kind!=='move'&&kind!=='emotions') demo.put({type:piece,color:color==='w'?'b':'w'},'e5');
    }
    this.sync(demo);this.setHighlights(null,[],null);
    if(kind==='jump'){
      const {x,z}=squareToWorld(jumpEnd);
      this.trackKnight(.5,.5,x,z,0,0);
      if(!play)return Promise.resolve();
    }
    const aspect=Math.min(1,this.camera.aspect);
    const front=this.direction();
    for(const model of this.pieces.values()){
      if(kind==='emotions'||(kind!=='court'&&kind!=='throne'&&kind!=='move'&&kind!=='jump')){
        model.rotation.y=Math.atan2(front.x,front.z)+(model.userData.type==='n'?.59:0);
      }
    }
    if(!play){
      if(kind==='court'||kind==='throne')return Promise.resolve();
      const victim=this.pieces.get('e5');
      const dir=this.direction();
      if(victim && isSignature(kind)){
        const duel=directDuel(kind,color==='w',this.pieces.get(from)!,victim,this.pieces.values(),this.effects,this.camera,true);
        this.stillDuel=duel.finish;
        const {center}=duel.pose(duel.act.sample);
        this.controls.minDistance=1.1;
        this.controls.minPolarAngle=.22;
        this.controls.maxPolarAngle=1.68;
        this.controls.target.copy(center);
        this.controls.update();
        return Promise.resolve();
      }
      if(victim && specials.includes(kind as Special)){
        const stage=this.still=new THREE.Group();
        stage.position.copy(victim.position);
        stage.rotation.y=Math.atan2(dir.x,dir.z);this.effects.add(stage);
        const sample={ufo:.41,piano:.331,balloon:.38,magic:.7,whale:.49};
        buildAct(kind as Special,stage,victim).pose(sample[kind as Special]);
        victim.userData.mood='shock';
        this.controls.target.set(.5,kind==='balloon'?1.64:1.28,-.5);
        dir.y=.38;
      }else this.controls.target.set(.5,.71,kind==='emotions'?.5:0);
      this.controls.minDistance=2.5;
      this.camera.position.copy(this.controls.target).add(dir.setLength((kind==='emotions'?3.2:6)/aspect));
      this.controls.update();
      return Promise.resolve();
    }
    if(kind==='emotions'){
      const actor=this.pieces.get('e4')!;
      const moods:Mood[]=['idle','alert','shock','check','happy','sleep','awe'];
      return this.tween(6300,t=>{
        const beat=t*moods.length;
        const mood=moods[Math.min(moods.length-1,Math.floor(beat))];
        actor.userData.mood=mood;
        actor.rotation.order='YXZ';
        actor.rotation.x=-.19*THREE.MathUtils.smoothstep(beat,5.91,6.32);
        actor.rotation.z=mood==='check'?.09*Math.sin(t*152):mood==='sleep'?.16*Math.sin(t*13):0;
        actor.position.y=.11+(mood==='happy'?.21*Math.abs(Math.sin(beat*Math.PI*2)):0);
      },[[.15,'step'],[.29,'pop'],[.43,'check'],[.58,'chime'],[.72,'sigh'],[.855,'choir']]);
    }
    if(kind==='court'||kind==='throne')return this.playVictory(kind==='court'?'w':'b');
    if(kind==='jump'||kind==='move')return this.animateMove('e4',kind==='jump'?jumpEnd:color==='w'?'e5':'e3').then(()=>this.audio.play('move'));
    return this.animateCapture(from,'e5',color,false,kind);
  }

  private createAbsurdWeapon(color: Color): THREE.Group {
    const weapon = new THREE.Group();
    if (color === 'w') {
      const wood = new THREE.MeshStandardMaterial({ color:0x995332,roughness:.82 });
      const club = new THREE.Mesh(new THREE.CapsuleGeometry(.09,.72,4,7),wood);
      club.position.y=.36;
      const knot = new THREE.Mesh(new THREE.DodecahedronGeometry(.15,0),wood);
      knot.position.y=.78;
      weapon.add(club,knot); weapon.userData.kind='club';
    } else {
      const metal = new THREE.MeshStandardMaterial({ color: 0x171b20, metalness: .75, roughness: .3 });
      const barrel = new THREE.Mesh(new THREE.BoxGeometry(.13,.13,.48),metal); barrel.position.z=.17;
      const grip = new THREE.Mesh(new THREE.BoxGeometry(.12,.28,.16),metal); grip.position.set(0,-.16,0); grip.rotation.x=-.3;
      const orangeTip = new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.045),new THREE.MeshStandardMaterial({color:0xe98e36,emissive:0x5a2100})); orangeTip.position.z=.43;
      const sight = new THREE.Mesh(new THREE.BoxGeometry(.04,.05,.08),metal); sight.position.set(0,.09,.16);
      const flash = new THREE.Mesh(new THREE.ConeGeometry(.18,.42,7),new THREE.MeshBasicMaterial({color:0xffd45c,transparent:true,opacity:.9})); flash.position.z=.67; flash.rotation.x=Math.PI/2; flash.scale.setScalar(.001); flash.userData.flash=true;
      weapon.add(barrel,grip,orangeTip,sight,flash); weapon.userData.kind='pistol';
    }
    weapon.traverse(object=>{if(object instanceof THREE.Mesh)object.castShadow=true;});
    return weapon;
  }

  setHighlights(selected: Square | null, legal: Square[], last?: [Square, Square] | null): void {
    if(last && last!==this.lastMove)this.celebration=performance.now()+1050;
    this.idle=performance.now();
    this.invalidate();
    this.selected = selected; this.legal = new Set(legal); if (last !== undefined) this.lastMove = last;
    for (const [square, mesh] of this.boardMeshes) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.color.setHex(isLightSquare(square) ? PALETTE.light : PALETTE.dark);
      material.emissive.setHex(0x000000);
      if (this.lastMove?.includes(square)) material.emissive.setHex(0x3c2a16);
      if(this.legal.has(square)){
        const capture=this.pieces.has(square) || (selected && this.pieces.get(selected)?.userData.type==='p' && selected[0]!==square[0]);
        material.color.setHex(capture ? 0xb4544a : 0x429763);
        material.emissive.setHex(capture ? 0x401510 : 0x0b301c);
      }
      if (square === this.selected) {
        material.color.setHex(0xc28b39);
        material.emissive.setHex(0x412908);
      }
    }
  }

  private advance?: (now:number)=>void;
  private restoreView?: ()=>void;
  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)');
  get filming() { return !!this.restoreView; }

  private direction() {
    const dir = this.camera.position.clone().sub(this.controls.target);
    dir.y = 0;
    return dir.normalize().setY(.94).normalize();
  }

  private async film<T>(action:()=>Promise<T>,restore?:(progress:number)=>void,focus?:THREE.Vector3) {
    const position = this.camera.position.clone(), target = this.controls.target.clone();
    const rotation = this.camera.quaternion.clone();
    this.controls.enabled = false;
    this.restoreView = () => {
      this.camera.position.copy(position);
      this.camera.quaternion.copy(rotation);
      this.controls.enabled = true;
      this.restoreView = undefined;
    };
    try {
      const result = await action();
      if(focus && this.studio){
        // Keep the hero in the final shot for replay, screenshots and export.
        position.copy(this.camera.position);
        rotation.copy(this.camera.quaternion);
        target.copy(focus);
        return result;
      }
      const end = this.camera.position.clone(), orientation = this.camera.quaternion.clone();
      const zoom=focus && this.dolly(focus,target,position);
      await this.tween(740,t=>{
        const u = t*t*(3-2*t);
        if(zoom)zoom(u);
        else{
          this.camera.position.lerpVectors(end,position,u);
          this.camera.quaternion.slerpQuaternions(orientation,rotation,u);
        }
        restore?.(u);
      });
      return result;
    } finally {
      this.controls.target.copy(target);
      if(!this.cinema)this.skipping=false;
      this.restoreView();
    }
  }

  private view(center:THREE.Vector3, offset:THREE.Vector3) {
    this.camera.position.copy(center).add(offset);
    this.camera.lookAt(center);
  }

  // Orbit the point of interest throughout a zoom. A straight camera chord
  // can cut through other pieces and lose the action halfway into a shot.
  private dolly(from:THREE.Vector3,to:THREE.Vector3,end:THREE.Vector3){
    const offset=new THREE.Vector3(),aim=new THREE.Vector3();
    const a=new THREE.Spherical().setFromVector3(offset.subVectors(this.camera.position,from));
    const b=new THREE.Spherical().setFromVector3(offset.subVectors(end,to));
    return (u:number)=>{
      aim.lerpVectors(from,to,u);
      offset.setFromSphericalCoords(a.radius*Math.pow(b.radius/a.radius,u),
        THREE.MathUtils.lerp(a.phi,b.phi,u),shortTurn(a.theta,b.theta,u));
      this.view(aim,offset);
    };
  }

  private async approach(center:THREE.Vector3, offset:THREE.Vector3, duration:number,pose?:(u:number)=>void) {
    const start = this.camera.position.clone(), rotation = this.camera.quaternion.clone();
    const end = center.clone().add(offset);
    const orientation = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().lookAt(end,center,this.camera.up));
    await this.tween(duration,t=>{
      const u = t*t*(3-2*t);
      pose?.(u);
      this.camera.position.lerpVectors(start,end,u);
      this.camera.quaternion.slerpQuaternions(rotation,orientation,u);
    });
  }

  private trackKnight(x:number,z:number,toX:number,toZ:number,travel:number,flight:number){
    const along=new THREE.Vector3(toX-x,0,toZ-z).normalize();
    const front=new THREE.Vector3(-along.z,0,along.x);
    const aim=.22+.58*travel;
    this.controls.minDistance=2;
    this.controls.maxPolarAngle=1.62;
    this.controls.target.set(THREE.MathUtils.lerp(x,toX,aim),.843+.89*flight,THREE.MathUtils.lerp(z,toZ,aim));
    const span=Math.max(2.377+1.123*flight,3.8/this.camera.aspect);
    const offset=front.addScaledVector(along,.26-.23*travel).setY(.228+.104*travel).setLength(span/.701);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  async animateMove(from: Square, to: Square): Promise<void> {
    const piece=this.pieces.get(from);if(!piece||this.motionOff)return;
    const start = piece.position.clone(); const endPos = squareToWorld(to);
    if(piece.userData.type==='n' && !this.filming){
      const rig=mountKnight(piece,piece.userData.key[0]==='w');
      const yaw=piece.rotation.y;
      const run=Math.atan2(endPos.x-start.x,endPos.z-start.z);
      const rest=facing(endPos.x,endPos.z);
      const ease=THREE.MathUtils.smoothstep;
      try{
        await this.tween(this.studio?1640:1120,t=>{
          const travel=ease(t,.071,.902);
          const leap=THREE.MathUtils.clamp((t-.206)/.522,0,1);
          const flight=4*leap*(1-leap);
          if(this.studio)this.trackKnight(start.x,start.z,endPos.x,endPos.z,travel,flight);
          const open=ease(t,0,.165)*(1-ease(t,.784,1));
          const lift=rig.pose(open,3.8*t,flight);
          const heading=shortTurn(shortTurn(yaw,run,ease(t,0,.185)),rest,ease(t,.765,1));
          const pitch=-.253*Math.sin(leap*2*Math.PI)+.106*Math.sin(travel*4*Math.PI)*(1-flight);
          piece.rotation.set(pitch,heading,0,'YXZ');
          piece.position.set(THREE.MathUtils.lerp(start.x,endPos.x,travel),.11+lift+1.54*flight,
            THREE.MathUtils.lerp(start.z,endPos.z,travel));
        },[[.06,'hoof'],[.174,'hoof'],[.246,'swing'],[.729,'hoof'],[.854,'hoof']]);
      }finally{rig.dispose()}
      return;
    }
    const yaw=piece.rotation.y;
    const delta=facing(endPos.x,endPos.z)-yaw;
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta));
    await this.tween(330,t=>{
        const smooth = t*t*(3-2*t);
        piece.rotation.y=yaw+turn*smooth;
        piece.position.x = THREE.MathUtils.lerp(start.x, endPos.x, smooth);
        piece.position.z = THREE.MathUtils.lerp(start.z, endPos.z, smooth);
        piece.position.y = 0.11 + Math.sin(Math.PI * t) * .3;
    });
  }

  async animateCapture(from:Square,to:Square,capturer:Color,enPassant:boolean,kind:Exit):Promise<Exit|null>{
    const captureSquare = enPassant ? `${to[0]}${from[1]}` as Square : to;
    const victim = this.pieces.get(captureSquare), attacker = this.pieces.get(from);
    if(!victim||!attacker||this.motionOff)return null;
    if(!this.fullScenes){await this.animateMove(from,to);return null;}
    victim.userData.mood='idle';attacker.userData.mood='alert';
    if(isSignature(kind)){
      await this.signature(kind,attacker,victim,capturer,to,enPassant);
      return kind;
    }
    const piece=attacker.userData.type as PieceSymbol;
    if(kind!=='pistol'&&(piece==='p'||piece==='k')){
      await this.signature(signatures[piece],attacker,victim,capturer,to,enPassant,kind);
      return kind;
    }
    return this.film(async()=>{
      const origin = attacker.position.clone(), focus = victim.position.clone().setY(.85);
      if(capturer==='w' && origin.distanceTo(victim.position)>1.05){
        const near=victim.position.clone().add(origin.clone().sub(victim.position).setLength(1));
        const jump=attacker.userData.type==='n';
        await this.tween(jump?550:440,t=>{
          attacker.position.lerpVectors(origin,near,THREE.MathUtils.smoothstep(t,.12,.88));
          attacker.position.y+=(jump?1.8:.23)*Math.sin(Math.PI*t);
        });
      }
      const middle = attacker.position.clone().lerp(focus,.5).setY(.95);
      const dir = this.direction();
      const aspect = Math.min(1,this.camera.aspect);
      const delta=attacker.position.clone().sub(victim.position);
      const horizontal=Math.abs(delta.dot(new THREE.Vector3(dir.z,0,-dir.x).normalize()));
      const depth=Math.abs(delta.dot(dir));
      const distance=depth*.5+Math.max((horizontal*.5+.8)/aspect,depth*.47+1)/.31;
      const close = dir.clone().multiplyScalar(5.4/aspect);
      const startYaw=attacker.rotation.y;
      const turn=(model:THREE.Group,sign:number)=>{
        const start=model.rotation.y;
        const arc=Math.atan2(dir.x,dir.z)+sign*(model.userData.type==='n'?.72:.32)-start;
        const angle=Math.atan2(Math.sin(arc),Math.cos(arc));
        return (u:number)=>{model.rotation.y=start+angle*u};
      };
      const turnA=turn(attacker,-1),turnV=turn(victim,1);
      await this.approach(middle,dir.clone().multiplyScalar(Math.max(5.4/aspect,distance)),680,u=>{
        turnA(u);turnV(u);
      });
      await this.animateAttack(from,captureSquare,capturer);
      await this.approach(focus,close,390);
      if(kind==='pistol'){
        const size=victim.scale.x;
        await this.tween(390,t=>{
          victim.userData.mood='brace';
          victim.scale.setScalar(size*(1-t*t));
          victim.rotation.z=.62*t*t;
        });
        victim.removeFromParent();
      }else await this.bonusExit(kind,victim,dir,attacker);
      attacker.userData.mood='happy';
      await this.approach(middle,dir.clone().multiplyScalar(Math.max(5.4/aspect,distance)),530,u=>turnA(1-u));
      attacker.rotation.y=startYaw;
      await this.animateMove(from,to);
      return kind;
    });
  }

  private bonusExit(kind:BonusExit,victim:THREE.Group,dir:THREE.Vector3,attacker:THREE.Group){
    if(kind==='pterodactyl')return this.pterodactylAbduction(victim,dir,attacker);
    if(kind==='police')return this.policeArrest(victim,dir,attacker);
    if(kind==='trapdoor')return this.trapdoorExit(victim);
    return this.special(kind,victim,dir,attacker);
  }

  private async signature(kind:Signature,actor:THREE.Group,target:THREE.Group,color:Color,to:Square,enPassant:boolean,bonus?:BonusExit){
    const director=directDuel(kind,color==='w',actor,target,this.pieces.values(),this.effects,this.camera,this.studio,!!bonus);
    const {act,start}=director;
    const focus=new THREE.Vector3();
    const end=squareToWorld(to);
    let yaw=0;
    try{
      await this.film(async()=>{
        if(this.studio){
          director.enter(1);
          director.pose(0);
          const offset=start.arm.clone();
          await this.tween(294,t=>{
            this.view(start.center,offset.copy(start.arm).multiplyScalar(1+.071*(1-t)*(1-t)));
          });
        }else{
          const zoom=this.dolly(this.controls.target,start.center,start.center.clone().add(start.arm));
          await this.tween(720,t=>{
            const u=t*t*(3-2*t);
            director.enter(t);
            zoom(u);
          });
        }
        await this.tween(act.duration,director.pose,act.cues);
        const last=director.pose(1);
        focus.copy(last.center);
        if(bonus){
          const dir=last.arm.clone().setY(0).normalize().setY(.59).normalize();
          director.detach(true);
          focus.copy(target.position).setY(.85);
          const offset=dir.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));
          await this.approach(focus,offset,390);
          await this.bonusExit(bonus,target,dir,actor);
          actor.userData.mood='happy';
          focus.set(end.x,.78,end.z);
          await this.approach(focus,offset,292);
          await this.animateMove(actor.userData.square,to);
          yaw=director.heading();
          return;
        }
        if(this.studio){
          const offset=last.arm.clone(),from=focus.clone();
          const close=new THREE.Vector3(end.x,kind==='shield'?.56:.752,end.z);
          const turn=actor.rotation.y,face=turn<0?-.13:.13;
          await this.tween(558,t=>{
            const u=t*t*(3-2*t);
            focus.lerpVectors(from,close,u);
            actor.rotation.y=shortTurn(turn,kind==='gallop'?face*4:face,u);
            this.view(focus,offset.copy(last.arm).multiplyScalar(1-.15*u));
          });
          return;
        }
        director.detach();
        yaw=director.heading();
        const startPos=actor.position.clone();
        if(enPassant)await this.tween(374,t=>{
          const u=t*t*(3-2*t);
          actor.position.set(THREE.MathUtils.lerp(startPos.x,end.x,u),.11+Math.sin(Math.PI*t)*.192,
            THREE.MathUtils.lerp(startPos.z,end.z,u));
        });
      },progress=>{
        director.returnView(progress);
        actor.rotation.set(0,shortTurn(yaw,facing(end.x,end.z),THREE.MathUtils.smoothstep(progress,.12,.95)),0,'XYZ');
      },focus);
    }finally{director.finish()}
  }

  private async special(kind:Special,victim:THREE.Group,dir:THREE.Vector3,attacker:THREE.Group){
    const stage=new THREE.Group();
    stage.position.copy(victim.position);stage.rotation.y=Math.atan2(dir.x,dir.z);
    this.effects.add(stage);
    try{
      const act=buildAct(kind,stage,victim);
      const focus=stage.position.clone(),offset=dir.clone();
      const aspect=Math.min(1,this.camera.aspect);
      const reactions:Record<Special,[number,Mood,number,Mood,Mood]>={
        ufo:[.31,'wonder',.74,'shock','wink'],
        piano:[.32,'wonder',.49,'brace','shock'],
        balloon:[.33,'down',.69,'happy','wonder'],
        whale:[.38,'down',.78,'shock','brace'],
        magic:[.39,'alert',.56,'wink','happy']
      };
      const [beat,first,finish,second,last]=reactions[kind];
      await this.tween(2850,t=>{
        attacker.userData.mood=t<beat?first:t<finish?second:last;
        victim.userData.mood=t<beat?first:t<finish?'shock':'brace';
        const zoom=THREE.MathUtils.smoothstep(t,0,.24);
        const height={balloon:1.67,ufo:1.38,whale:1.1,piano:.79,magic:.72}[kind];
        const distance={balloon:5.75,ufo:5.23,whale:5.32,piano:4.7,magic:3.85}[kind];
        focus.y=THREE.MathUtils.lerp(.85,height,zoom);
        offset.copy(dir).setY(dir.y-.38*zoom).normalize().multiplyScalar(THREE.MathUtils.lerp(5.4,distance,zoom)/aspect);
        offset.applyAxisAngle(new THREE.Vector3(0,1,0),kind==='piano'?.55*zoom:0);
        this.view(focus,offset);
        act.pose(t);
      },act.cues);
    }finally{release(stage);victim.removeFromParent();}
  }

  private async animateAttack(from: Square, targetSquare: Square, capturer: Color): Promise<void> {
    const actor=this.pieces.get(from), victim=this.pieces.get(targetSquare);
    if(!actor || !victim) return;
    const prop=this.createAbsurdWeapon(capturer);
    const flash=prop.children.find(child=>child.userData.flash);
    const forward=victim.position.clone().sub(actor.position).normalize();
    const tiltAxis=new THREE.Vector3(forward.z,0,-forward.x);
    const side=tiltAxis.clone();
    if(side.dot(this.direction())<0) side.negate();
    const hit=victim.position.clone();
    hit.y+=new THREE.Box3().setFromObject(victim).getSize(new THREE.Vector3()).y*.82;
    const impact=new THREE.Mesh(new THREE.IcosahedronGeometry(.14,0),
      new THREE.MeshBasicMaterial({color:0xffce52,transparent:true,opacity:0}));
    impact.position.copy(hit);
    this.effects.add(prop,impact);
    const white=capturer==='w', base=victim.quaternion.clone();
    const restingRotation=victim.rotation.clone();
    const direction=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
    const smooth=THREE.MathUtils.smoothstep;
    try {
      await this.tween(white?1150:1080,t=>{
        victim.userData.mood=t<.28?'idle':t<.55?'shock':t<.73?'brace':'shock';
        actor.userData.mood=white&&t>.54?(t<.73?'brace':'wink'):'alert';
        const draw=smooth(t,0,.32), hide=smooth(t,.79,1);
        const visible=draw*(1-hide);
        const pulse=Math.sin(Math.PI*smooth(t,.59,.78));
        prop.scale.setScalar(smooth(t,0,.18)*(1-smooth(t,.87,1)));
        prop.position.copy(actor.position).addScaledVector(side,.36+.09*Math.sin(draw*Math.PI));
        if(white){
          prop.position.addScaledVector(forward,(-.08+.36*smooth(t,.38,.59))*visible);
          prop.position.y=THREE.MathUtils.lerp(.4,hit.y+.14,visible);
          direction.subVectors(hit,prop.position).normalize();
          const swing=smooth(t,.395,.60);
          const angle=.4-.92*smooth(t,.08,.39)+2.26*swing-.94*smooth(t,.63,.95);
          direction.y=0;
          direction.normalize().multiplyScalar(Math.sin(angle)).addScaledVector(up,Math.cos(angle));
          prop.quaternion.setFromUnitVectors(up,direction);
        } else {
          prop.position.y+=.27+.54*visible+.13*Math.sin(visible*Math.PI);
          prop.position.addScaledVector(forward,-.24+.32*visible-.1*pulse);
          prop.rotation.set(.95*(1-visible)-.18*pulse,Math.atan2(forward.x,forward.z),
            -.42*(1-visible),'YXZ');
          if(flash) flash.scale.setScalar(pulse);
        }
        impact.material.opacity=pulse;
        impact.scale.setScalar(1+1.6*pulse);
        victim.quaternion.setFromAxisAngle(tiltAxis,.21*pulse).multiply(base);
      },white?[[.39,'swing'],[.59,'bonk']]:[[.09,'draw'],[.59,'pop']]);
    } finally {
      // Keep the original Euler representation for the next scene's local tilt.
      victim.rotation.copy(restingRotation);
      this.effects.remove(prop,impact);
      for(const root of [prop,impact]) root.traverse(node=>{
        if(node instanceof THREE.Mesh){node.geometry.dispose(); node.material.dispose();}
      });
    }
  }

  private createPterodactyl(): THREE.Group {
    const creature = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({ color:0x8e4e72,roughness:.72,side:THREE.DoubleSide });
    const body=new THREE.Mesh(new THREE.DodecahedronGeometry(.27),skin);
    body.scale.set(1,.86,2.7); body.castShadow=true;
    const head=new THREE.Mesh(new THREE.DodecahedronGeometry(.24),skin);
    head.position.set(0,.085,.77);
    const crest=new THREE.Mesh(new THREE.ConeGeometry(.145,.61,6),skin);
    crest.rotation.x=-1; crest.position.set(0,.255,.53);
    creature.add(body,head);
    const wingGeometry=carved([[0,.29],[.67,.67],[1.35,.49],[2.28,-.38],[1.43,-.14],[1.04,-.31],[.82,-.18],[.46,-.39],[0,-.32]],.036,.009);
    wingGeometry.rotateX(Math.PI/2);
    const left=new THREE.Group();
    left.add(new THREE.Mesh(wingGeometry,skin));
    for(const [x,z] of [[2.28,-.38],[1.04,-.31],[.46,-.39]] as const)
      cord(left,surface(0xe4a066),.025,[0,.04,.16],[.64,.046,.53],[x,.04,z]);
    const right=left.clone();right.scale.x=-1;creature.add(left,right);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(.12,.55,5),new THREE.MeshStandardMaterial({color:0xe4b65f})); beak.position.z=1.25; beak.rotation.x=Math.PI/2; creature.add(beak);
    beak.position.set(0,.065,1.14);
    creature.add(crest);
    const eyes=new THREE.MeshBasicMaterial({color:0xffe6a3});
    const pupil=new THREE.MeshBasicMaterial({color:0x261529});
    for(const sign of [-1,1]){
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.073,8,6),eyes);
      eye.position.set(.19*sign,.14,.82);
      const dot=new THREE.Mesh(new THREE.SphereGeometry(.038,7,5),pupil);
      dot.position.set(.244*sign,.14,.85);
      const claw=new THREE.Mesh(new THREE.ConeGeometry(.07,.24,5),eyes);
      claw.rotation.x=Math.PI; claw.position.set(.105*sign,-.195,0);
      creature.add(eye,dot,claw);
    }
    creature.scale.setScalar(.85); return creature;
  }

  private async pterodactylAbduction(victim: THREE.Group, dir: THREE.Vector3,attacker?:THREE.Group): Promise<void> {
    const bird=this.createPterodactyl(), target=victim.position.clone();
    const right=new THREE.Vector3(dir.z,0,-dir.x).normalize();
    const clearance=new THREE.Box3().setFromObject(victim).getSize(new THREE.Vector3()).y+.22;
    const yaw=victim.rotation.y;
    const center=target.clone(), offset=new THREE.Vector3();
    const wings=bird.children.slice(2,4);
    this.effects.add(bird);
    await this.tween(2050,t=>{
      if(attacker)attacker.userData.mood=t<.49?'wonder':t<.65?'brace':'shock';
      victim.userData.mood=t<.49?'wonder':'shock';
      const arrive=THREE.MathUtils.smoothstep(t,0,.49);
      const lift=THREE.MathUtils.smoothstep(t,.52,1);
      const travel=6*(arrive-1)+4*lift;
      bird.position.copy(target).addScaledVector(right,travel);
      bird.position.y+=clearance+2.7*(1-arrive)**2+3.4*lift*lift;
      // Model faces +Z. The slope is the derivative of height along the flight path.
      bird.rotation.set(-Math.atan(.9*(arrive-1)+1.7*lift),Math.atan2(right.x,right.z),0,'YXZ');
      wings.forEach((wing,i)=>wing.rotation.z=(i?-1:1)*Math.sin(t*32)*.46);
      victim.position.copy(target).addScaledVector(right,4*lift);
      victim.position.y+=3.4*lift*lift;
      victim.rotation.y=yaw+.22*Math.sin(lift*Math.PI*2);
      center.copy(victim.position);
      center.y+=THREE.MathUtils.lerp(.74,clearance*.6,arrive);
      this.view(center,offset.copy(dir).multiplyScalar((5.4+1.7*arrive)/Math.min(1,this.camera.aspect)));
    },[[.02,'flap'],[.12,'cry'],[.23,'flap'],[.43,'flap'],[.63,'flap'],[.82,'flap']]);
    victim.removeFromParent();
    release(bird);
  }

  private async policeArrest(victim:THREE.Group,dir:THREE.Vector3,attacker:THREE.Group){
    const pair=[officer(-1),officer(1)];
    const origin=victim.position.clone();
    const front=dir.clone().setY(0).normalize();
    const right=new THREE.Vector3(front.z,0,-front.x);
    const yaw=Math.atan2(front.x,front.z);
    const light=new THREE.PointLight(0x397cff,0,2.4);
    this.effects.add(light,...pair.map(p=>p.root));
    const smooth=THREE.MathUtils.smoothstep;
    const center=origin.clone(), offset=dir.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));
    try{
      await this.tween(2850,t=>{
        attacker.userData.mood=t<.44?'alert':t<.59?'wink':'happy';
        victim.userData.mood=t<.44?'shock':'down';
        const arrive=smooth(t,0,.37),turn=smooth(t,.31,.48);
        const grip=smooth(t,.44,.55),out=smooth(t,.59,1);
        const run=Math.min(1,Math.sin(arrive*Math.PI)*2.8+Math.sin(out*Math.PI)*3);
        const phase=Math.PI*(5*arrive+7*out);
        const blink=.5+.5*Math.cos(t*10*Math.PI);
        center.copy(origin).addScaledVector(front,out*3.4);
        victim.position.copy(center);
        victim.position.y+=.21*grip+.05*run*Math.abs(Math.sin(phase));
        victim.rotation.z=.095*grip*Math.sin(phase);
        for(const {root,pose,sign} of pair){
          root.position.copy(center).addScaledVector(right,sign*(.625+2.55*(1-arrive)));
          root.position.addScaledVector(front,-.32*(1-arrive));
          root.rotation.y=yaw-sign*(1-turn)*1.44;
          pose(phase+sign*.2,run,grip,sign<0?blink:1-blink);
        }
        light.position.copy(center).addScaledVector(right,.6*(1-2*blink));
        light.position.y+=1.3;
        light.color.setHex(blink>.5?0x317aff:0xff3850);
        light.intensity=arrive*(1-out)*2;
        center.addScaledVector(front,-out*out*out*2.35).setY(.85);
        this.view(center,offset);
      },[[0,'siren'],[.09,'step'],[.16,'step'],[.23,'step'],[.3,'step'],
        [.36,'whistle'],[.51,'cuffs'],[.6,'siren'],[.68,'step'],[.74,'step'],
        [.79,'step'],[.84,'step'],[.9,'step']]);
    }finally{
      victim.removeFromParent();
      for(const {root} of pair) root.traverse(node=>{
        if(node instanceof THREE.Mesh){node.geometry.dispose();node.material.dispose();}
      });
      this.effects.clear();
    }
  }

  private async trapdoorExit(victim: THREE.Group): Promise<void> {
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.08,6,16),new THREE.MeshStandardMaterial({color:0xffb33e,emissive:0x733000})); ring.rotation.x=Math.PI/2; ring.position.copy(victim.position); ring.position.y=.12; this.effects.add(ring);
    const startY=victim.position.y; await this.tween(720,(t)=>{victim.rotation.y=t*Math.PI*5; victim.scale.setScalar(THREE.MathUtils.lerp(.92,.03,t)); victim.position.y=startY-Math.pow(t,2)*.7; ring.scale.setScalar(1+Math.sin(t*Math.PI)*.45);},[[0,'portal'],[.84,'pop']]);
    this.root.remove(victim);release(ring);
  }

  async playVictory(winner:Color): Promise<void> {
    if(!this.fullScenes||(!this.cinema&&!this.finales)) return;
    const court=new THREE.Group();
    const dir=this.direction();
    const aspect=Math.min(1,this.camera.aspect);
    this.pieces.forEach(p=>p.visible=false);
    this.effects.add(court);
    try {
      await this.film(async()=>{
        if(winner==='b'){
          const throne=new THREE.Group();
          const seat=new THREE.MeshStandardMaterial({color:0x962452});
          const gold=new THREE.MeshStandardMaterial({color:0xffbd4a});
          const chair=(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material)=>{
            const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
            m.position.set(x,y,z); throne.add(m);
          };
          chair(1,.17,.92,0,.24,0,seat);
          chair(1,1.12,.13,0,.72,-.44,seat);
          for(const x of [-.48,.48]){
            chair(.09,1.45,.1,x,.73,-.44,gold);
            chair(.09,.6,.1,x,.3,.38,gold);
            chair(.13,.1,.95,x,.61,0,gold);
          }
          const king=this.createPiece('k','w');
          king.position.y=.325; throne.add(king);
          throne.rotation.y=Math.atan2(dir.x,dir.z);
          throne.position.y=.11; court.add(throne);
          await this.approach(new THREE.Vector3(0,1,0),dir.clone().multiplyScalar(5.4/aspect),750);
          this.audio.play('throne');
          await this.pterodactylAbduction(throne,dir);
          return;
        }
        court.rotation.y=Math.atan2(dir.x,dir.z);
        const pose=courtroom(court,this.createPiece('k','w'),this.createPiece('k','b'));
        const center=new THREE.Vector3(0,1.43,0);
        const offset=dir.clone().setY(.22).normalize();
        const wide=Math.max(6.6,8.55/this.camera.aspect);
        pose(0);
        await this.approach(center,offset.clone().multiplyScalar(wide),720);
        const right=new THREE.Vector3(dir.z,0,-dir.x).normalize();
        const aim=new THREE.Vector3(), arm=new THREE.Vector3();
        await this.tween(4700,t=>{
          pose(t);
          const push=THREE.MathUtils.smoothstep(t,.465,.81);
          const shake=.064*Math.sin(THREE.MathUtils.smoothstep(t,.45,.53)*Math.PI*2);
          aim.copy(center).addScaledVector(right,push).addScaledVector(dir,.33*push);
          aim.y+=shake-.21*push;
          arm.copy(offset).multiplyScalar(THREE.MathUtils.lerp(wide,Math.max(4.65,3.55/aspect),push));
          this.view(aim,arm);
        },[[.22,'gavel'],[.32,'swing'],[.45,'clang'],[.58,'step'],[.65,'step'],
           [.72,'slam'],[.85,'cuffs'],[.88,'sigh']]);
      });
    } finally {
      this.pieces.forEach(p=>p.visible=true);
      const materials=new Set<THREE.Material>();
      court.traverse(node=>{
        if(node instanceof THREE.Mesh){
          node.geometry.dispose();
          materials.add(node.material);
        }
      });
      materials.forEach(m=>m.dispose());
      this.effects.clear();
    }
  }

  private async tween(duration:number,update:(t:number)=>void,cues:[number,Cue][]=[]):Promise<void>{
    if(!this.cinema && this.motion==='fast')duration/=2;
    if(this.skipping){update(1);return;}
    let next=0;
    const writer=this.frameWriter;
    if(writer){
      const start=writer.time;
      do{
        const t=Math.min(1,(writer.time-start)/duration);
        while(next<cues.length && cues[next]![0]<=t)this.audio.play(cues[next++]![1]);
        update(t);
        this.draw(writer.time);
        await writer.frame(this.canvas);
        if(t===1||this.skipping)return;
      }while(true);
    }
    return new Promise(resolve=>{
      const start=performance.now();
      this.advance=now=>{
        const t=this.skipping?1:THREE.MathUtils.clamp((now-start)/duration,0,1);
        while(!this.skipping && next<cues.length && cues[next]![0]<=t){
          const [at,sound]=cues[next++]!;
          if(sound!=='step'||t-at<.08) this.audio.play(sound);
        }
        update(t);
        if(t===1){ this.advance=undefined; resolve(); }
      };
    });
  }

  setTheme(theme: 'sunset' | 'blue'): void {
    this.invalidate();
    this.scene.background=this.skies[theme];
    this.scene.fog = new THREE.Fog(theme === 'blue' ? 0x31475a : PALETTE.sky, 18, 45);
    this.renderer.toneMappingExposure = theme === 'blue' ? .78 : 1.05;
  }

  resetCamera(): void {
    this.controls.minPolarAngle=.35;
    this.controls.maxPolarAngle=1.28;
    this.controls.minDistance=9;
    const side = this.playerColor === 'w' ? 1 : -1;
    this.controls.target.set(0,.25,0);
    this.camera.position.set(7.7*side,9.25,10.4*side).setLength(this.boardDistance()).add(this.controls.target);
    this.controls.update();
  }
  topCamera(): void { this.camera.position.set(0, 14.5/Math.min(1,this.camera.aspect), .01); this.controls.target.set(0,0,0); this.controls.update(); }
  flipCamera(): void { this.camera.position.x *= -1; this.camera.position.z *= -1; this.controls.update(); }

  private boardDistance(){
    return Math.max(16.9,20.1/this.camera.aspect);
  }
  private bindInput(): void {
    this.renderer.domElement.addEventListener('contextmenu', (event) => event.preventDefault());
    this.renderer.domElement.addEventListener('pointerup', (event) => {
      if (event.button !== 0 || !this.handler) return;
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects([...this.pieces.values(), ...this.boardMeshes.values()], true);
      for (const hit of hits) {
        const root = hit.object.userData.pieceRoot as THREE.Group | undefined;
        const square = (root?.userData.square ?? hit.object.userData.square) as Square | undefined;
        if (square) { this.handler(square); return; }
      }
      const point = new THREE.Plane(new THREE.Vector3(0,1,0),0).intersectLine(new THREE.Line3(this.camera.position, this.raycaster.ray.at(50,new THREE.Vector3())),new THREE.Vector3());
      if (point) { const square=worldToSquare(point.x,point.z); if(square) this.handler(square); }
    });
    this.renderer.domElement.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.setHighlights(null, []);
    });
  }

  private resize(): void {
    if(this.frameWriter)return;
    this.invalidate();
    const [width,height]=this.filmSize??[Math.max(1,this.mount.clientWidth),Math.max(1,this.mount.clientHeight)];
    const ratio=this.filmSize?1:Math.min(window.devicePixelRatio,innerWidth<700?1.5:2);
    if(this.renderer.getPixelRatio()!==ratio)this.renderer.setPixelRatio(ratio);
    const old=this.boardDistance();
    this.camera.aspect=width/height;
    if(!this.filming){
      const offset=this.camera.position.clone().sub(this.controls.target);
      this.camera.position.copy(this.controls.target).add(offset.multiplyScalar(this.boardDistance()/old));
    }
    this.camera.fov=39;
    this.camera.updateProjectionMatrix();this.renderer.setSize(width,height,false);
  }
  private animate = (): void => {
    this.animationFrame = requestAnimationFrame(this.animate);
    if(this.frameWriter)return;
    const now=performance.now();
    const playing=!!this.advance||this.filming;
    if(!playing&&this.covered?.()&&!this.onFrame)return;
    this.advance?.(now);
    if(!this.filming)this.controls.update();
    // Static previews and games with animations off need a new frame only
    // when the board, camera, settings or window actually change.
    const still=this.cinema||this.motionOff||(!this.reactions&&(!this.danger.size||now-this.positionSince>=2850));
    if(!playing&&still&&!this.dirty&&!this.onFrame)return;
    this.draw(now);
    this.dirty=playing||!still;
  };
  private draw(time:number){
    // On narrow screens the camera backs away to fit the board.
    const fog=this.scene.fog;
    if(fog instanceof THREE.Fog){
      fog.near=Math.max(18,this.camera.position.length()+4);
      fog.far=fog.near+27;
    }
    this.emote(time);
    const map=this.scene.background as THREE.CanvasTexture;
    this.camera.getWorldDirection(this.look);
    map.repeat.x=Math.min(1,this.camera.aspect*.24);
    map.offset.x=Math.atan2(this.look.x,-this.look.z)/(2*Math.PI)-map.repeat.x*.5;
    this.renderer.render(this.scene,this.camera);
    this.onFrame?.(this.canvas);
  };
  dispose(): void { cancelAnimationFrame(this.animationFrame); this.controls.dispose(); this.skies.sunset.dispose(); this.skies.blue.dispose(); this.renderer.dispose(); }
}
