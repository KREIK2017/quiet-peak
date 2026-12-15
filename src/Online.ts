import type {Color} from 'chess.js';
import {inTelegram,invitedRoom,inviteLink,shareRoom} from './telegram';
import {remaining,type Action,type Match} from './game/Match';

export interface RoomState extends Match {
  now:number;
  color:Color;
  connected:boolean;
  ready:boolean;
}
const prefix='quiet-peak-seat:';
const recent=prefix+'recent';
const roomUrl=(id:string)=>location.origin+location.pathname+'?room='+id+(inTelegram?'&tg=1':'');
const invitation=(id:string)=>inTelegram?inviteLink(id):roomUrl(id);
const terminal:Record<number,string>={
  4001:'Партію відкрито в іншій вкладці.',
  4003:'Обидва місця вже зайняті.',
  4004:'Кімната не існує або термін її дії минув.'
};
export class Online {
  private socket?:WebSocket;
  private ping?:number;
  private lastSeen=0;
  private retries=0;
  private id='';
  private key='';
  private syncedAt=0;
  active=false;
  online=false;
  state?:RoomState;

  constructor(private update:(snapshot:RoomState)=>Promise<void>,private render:()=>void,
    private notify:(message:string)=>void){
    const resume=document.getElementById('resume-room')!;
    try{
      const last=localStorage.getItem(recent);
      if(last && localStorage.getItem(prefix+last)){
        resume.hidden=false;
        resume.onclick=()=>location.assign(roomUrl(last));
      }
    }catch{ /* Local play is still available. */ }
    const lobby=document.getElementById('lobby')!;
    const title=document.getElementById('lobby-title')!;
    const note=document.getElementById('lobby-note')!;
    const link=document.querySelector<HTMLInputElement>('#invite')!;
    const join=document.getElementById('join-room')!;
    const copy=document.getElementById('copy-invite')!;
    const telegram=document.getElementById('share-telegram')!;
    telegram.onclick=()=>shareRoom(this.id);
    const show=(heading:string,detail:string)=>{
      lobby.classList.remove('hidden');
      title.textContent=heading;note.textContent=detail;
      join.hidden=copy.hidden=link.hidden=telegram.hidden=true;
    };
    this.error=message=>show('Кімната недоступна',message);
    this.wait=()=>{
      show('Запросіть друга','Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.');
      link.hidden=copy.hidden=false;link.value=invitation(this.id);
      telegram.hidden=!inTelegram && location.hostname!=='funny-chess.pp.ua';
    };
    const connect=()=>{
      this.active=true;
      localStorage.setItem(prefix+this.id,this.key);
      history.replaceState(null,'',roomUrl(this.id));
      document.getElementById('menu')!.classList.add('hidden');
      show('Підключення…','Очікуємо на відповідь сервера.');
      this.connect();
    };
    document.getElementById('create-room')!.onclick=async()=>{
      show('Створюємо кімнату…','Готуємо посилання для друга.');
      try{
        const chosen=document.querySelector<HTMLSelectElement>('#color')!.value;
        const color=chosen==='random'?(Math.random()<.5?'w':'b'):chosen;
        this.key=crypto.randomUUID();
        const minutes=document.querySelector<HTMLSelectElement>('#minutes')!.value;
        const response=await fetch('/api/rooms',{method:'POST',headers:{'X-Color':color,'X-Minutes':minutes,'X-Seat':this.key},
          signal:AbortSignal.timeout(12000)});
        if(response.status===429){this.error('Забагато кімнат. Спробуйте за хвилину.');return;}
        if(!response.ok)throw Error();
        this.id=(await response.json()).id;
        connect();
      }catch{this.error('Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.');}
    };
    document.getElementById('leave-room')!.onclick=()=>this.leave();
    const share=async()=>{
      try{
        await navigator.clipboard.writeText(invitation(this.id));
        if(lobby.classList.contains('hidden'))this.notify('Посилання скопійовано');
        else note.textContent='Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.';
      }catch{
        if(link.hidden || lobby.classList.contains('hidden'))window.prompt('Посилання на кімнату',invitation(this.id));
        else {link.select();note.textContent='Скопіюйте виділене посилання.';}
      }
    };
    copy.onclick=share;
    document.getElementById('room-link')!.onclick=share;

    const id=invitedRoom;
    if(!id)return;
    if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)){this.error('Перевірте посилання на кімнату.');return;}
    this.id=id;
    try{
      const saved=localStorage.getItem(prefix+id);
      if(saved){this.key=saved;connect();}
      else{
        show('Вас запрошено','Місце закріпиться за цим браузером. Реєстрація не потрібна.');
        join.hidden=false;
        join.onclick=()=>{
          try{this.key=crypto.randomUUID();connect();}
          catch{this.error('Дозвольте зберігання даних у браузері.');}
        };
      }
    }catch{this.error('Дозвольте зберігання даних у браузері.');}
  }

  private error:(message:string)=>void;
  private wait:()=>void;
  private queue=Promise.resolve();

  private connect(){
    const url=new URL('/api/rooms/'+this.id,location.origin);
    url.protocol=location.protocol==='https:'?'wss:':'ws:';
    const ws=this.socket=new WebSocket(url,this.key);
    this.lastSeen=Date.now();
    const offline=()=>{this.online=false;this.render();ws.close();};
    window.addEventListener('offline',offline);
    this.ping=window.setInterval(()=>{
      if(Date.now()-this.lastSeen>45000)ws.close();
      else if(ws.readyState===WebSocket.OPEN)ws.send('ping');
    },20000);
    ws.onmessage=e=>{
      this.lastSeen=Date.now();
      if(e.data==='pong')return;
      if(e.data==='invalid'){this.notify('Хід відхилено. Оновлюємо позицію…');ws.close();return;}
      this.retries=0;
      const snapshot:RoomState=JSON.parse(e.data);
      const syncedAt=performance.now();
      this.queue=this.queue.then(async()=>{
        if(this.socket!==ws || ws.readyState!==WebSocket.OPEN)return;
        this.online=true;this.state=snapshot;this.syncedAt=syncedAt;
        try{localStorage.setItem(recent,this.id);}catch{ /* optional shortcut */ }
        if(!snapshot.ready)this.wait();
        else document.getElementById('lobby')!.classList.add('hidden');
        await this.update(snapshot);
      }).catch(()=>this.error('Не вдалося відновити позицію. Оновіть сторінку.'));
    };
    ws.onclose=e=>{
      window.removeEventListener('offline',offline);
      clearInterval(this.ping);
      if(e.code===4004||e.code===4003){
        try{
          if(localStorage.getItem(recent)===this.id)localStorage.removeItem(recent);
          localStorage.removeItem(prefix+this.id);
        }catch{ /* storage unavailable */ }
      }
      this.online=false;this.render();
      if(!document.getElementById('lobby')!.classList.contains('hidden') && !this.state?.ready)this.error('Відновлюємо з’єднання…');
      const reason=terminal[e.code];
      if(reason){this.error(reason);return;}
      if(!this.state && this.retries>=3){this.error('Сервер не відповідає. Спробуйте оновити сторінку.');return;}
      window.setTimeout(()=>this.connect(),Math.min(8000,700*2**this.retries++));
    };
  }
  left(color:Color){
    const s=this.state;
    return s?remaining(s,color,s.now+performance.now()-this.syncedAt):0;
  }
  send(uci?:string,action?:Action){
    if(!this.online || !this.state?.ready || this.socket?.readyState!==WebSocket.OPEN)return false;
    this.socket.send(JSON.stringify({round:this.state.round,ply:this.state.moves.length,uci,action}));
    return true;
  }
  leave(){location.replace(location.pathname+(inTelegram?'?tg=1':''));}
}
