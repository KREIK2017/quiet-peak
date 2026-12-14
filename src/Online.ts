import type {Color} from 'chess.js';
import type {Exit} from './game/episodes';

export interface RoomState {
  color:Color;
  connected:boolean;
  ready:boolean;
  moves:{uci:string;exit?:Exit}[];
}
const prefix='quiet-peak-seat:';
const roomUrl=(id:string)=>location.origin+location.pathname+'?room='+id;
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
  active=false;
  online=false;
  state?:RoomState;

  constructor(private update:(snapshot:RoomState)=>Promise<void>,private render:()=>void,
    private notify:(message:string)=>void){
    const lobby=document.getElementById('lobby')!;
    const title=document.getElementById('lobby-title')!;
    const note=document.getElementById('lobby-note')!;
    const link=document.querySelector<HTMLInputElement>('#invite')!;
    const join=document.getElementById('join-room')!;
    const copy=document.getElementById('copy-invite')!;
    const show=(heading:string,detail:string)=>{
      lobby.classList.remove('hidden');
      title.textContent=heading;note.textContent=detail;
      join.hidden=copy.hidden=link.hidden=true;
    };
    this.error=message=>show('Кімната недоступна',message);
    this.wait=()=>{
      show('Запросіть друга','Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.');
      link.hidden=copy.hidden=false;link.value=roomUrl(this.id);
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
        const response=await fetch('/api/rooms',{method:'POST',headers:{'X-Color':color,'X-Seat':this.key},
          signal:AbortSignal.timeout(12000)});
        if(!response.ok)throw Error();
        this.id=(await response.json()).id;
        connect();
      }catch{this.error('Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.');}
    };
    document.getElementById('leave-room')!.onclick=()=>this.leave();
    const share=async()=>{
      try{
        await navigator.clipboard.writeText(roomUrl(this.id));
        if(lobby.classList.contains('hidden'))this.notify('Посилання скопійовано');
        else note.textContent='Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.';
      }catch{
        if(link.hidden || lobby.classList.contains('hidden'))window.prompt('Посилання на кімнату',roomUrl(this.id));
        else {link.select();note.textContent='Скопіюйте виділене посилання.';}
      }
    };
    copy.onclick=share;
    document.getElementById('room-link')!.onclick=share;

    const id=new URLSearchParams(location.search).get('room');
    if(!id)return;
    if(!/^[a-f0-9-]{36}$/.test(id)){this.error('Перевірте посилання на кімнату.');return;}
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
      this.queue=this.queue.then(async()=>{
        if(this.socket!==ws || ws.readyState!==WebSocket.OPEN)return;
        this.online=true;this.state=snapshot;
        if(!snapshot.ready)this.wait();
        else document.getElementById('lobby')!.classList.add('hidden');
        await this.update(snapshot);
      }).catch(()=>this.error('Не вдалося відновити позицію. Оновіть сторінку.'));
    };
    ws.onclose=e=>{
      clearInterval(this.ping);
      this.online=false;this.render();
      const reason=terminal[e.code];
      if(reason){this.error(reason);return;}
      if(!this.state && this.retries>=3){this.error('Сервер не відповідає. Спробуйте оновити сторінку.');return;}
      window.setTimeout(()=>this.connect(),Math.min(8000,700*2**this.retries++));
    };
  }
  send(uci:string){
    if(!this.online || !this.state?.ready || this.socket?.readyState!==WebSocket.OPEN)return false;
    this.socket.send(JSON.stringify({ply:this.state.moves.length,uci}));
    return true;
  }
  leave(){location.replace(location.pathname);}
}
