import { DurableObject } from 'cloudflare:workers';
import {telegramWebhook} from './telegram.ts';
import {accountRequest,accountId,deliverWelcome} from './accounts.js';
export {Player} from './accounts.js';
import { Chess } from 'chess.js';
import { endViewing, fresh, play, side, timeout } from '../src/game/Match.ts';

const day = 86400000;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const reply = (data, status=200) => Response.json(data, {status, headers:{'Cache-Control':'no-store'}});

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if(url.pathname==='/api/telegram')return telegramWebhook(request,env.TELEGRAM_WEBHOOK_SECRET,async(chat,choice,start)=>{
      const id=env.PLAYERS.idFromName(await accountId(chat));
      const player=env.PLAYERS.get(id);
      const lang=await player.chatLanguage(choice);
      if(start)ctx.waitUntil(deliverWelcome(player,env.TELEGRAM_BOT_TOKEN,chat,lang));
      return lang;
    });
    if(request.headers.get('Origin') !== url.origin) return reply(null,403);
    if(url.pathname==='/api/account')return accountRequest(request,env,ctx);
    const create = request.method === 'POST' && url.pathname === '/api/rooms';
    if(create){
      const key=request.headers.get('CF-Connecting-IP') || 'local';
      if(!(await env.CREATE_LIMIT.limit({key})).success)return reply(null,429);
    }
    const id = create ? crypto.randomUUID() : url.pathname.split('/').pop();
    if(!create && (url.pathname !== '/api/rooms/'+id || !uuid.test(id) ||
       request.headers.get('Upgrade')?.toLowerCase() !== 'websocket')) return reply(null,404);
    const stub = env.ROOMS.get(env.ROOMS.idFromName(id));
    if(create) return stub.fetch(new Request(url.origin+'/api/rooms/'+id, {
      method:'POST', headers:request.headers
    }));
    return stub.fetch(request);
  }
};

export class ChessRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx,env);
    this.chess = new Chess();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
    ctx.blockConcurrencyWhile(async()=>{
      this.room = await ctx.storage.get('room');
      if(this.room && !this.room.round){
        this.room={...fresh(),...this.room};
      }
      for(const {uci} of this.room?.moves ?? []) this.chess.move(uci);
      if(this.room && !this.room.end && this.chess.isGameOver()){
        this.room.end={reason:'Партію завершено',winner:null};
      }
    });
  }

  persist(){
    this.room.expires = Date.now()+day;
    this.ctx.storage.put('room',this.room);
    this.schedule();
  }

  schedule(){
    const {start,clock,expires}=this.room;
    this.ctx.storage.setAlarm(start===null?expires:Math.min(expires,start+clock[this.chess.turn()]));
  }

  fetch(request) {
    // The invite contains only the room id. A separate credential stays in each browser.
    if(request.method === 'POST'){
      const key = request.headers.get('X-Seat');
      const host = request.headers.get('X-Color');
      if(!uuid.test(key) || !['w','b'].includes(host) || this.room) return reply(null,400);
      const minutes=Number(request.headers.get('X-Minutes'));
      if(![0,3,5,10].includes(minutes))return reply(null,400);
      this.room = {host, seats:{[host]:key}, ...fresh(minutes)};
      this.persist();
      return reply({id:new URL(request.url).pathname.split('/').pop()},201);
    }
    const key = request.headers.get('Sec-WebSocket-Protocol');
    if(!uuid.test(key)) return reply(null,403);
    const [client,socket] = Object.values(new WebSocketPair());
    const response = new Response(null,{status:101,webSocket:client,headers:{'Sec-WebSocket-Protocol':key}});
    const room = this.room;
    const color = room && (room.seats.w===key?'w':room.seats.b===key?'b':room.host==='w'?'b':'w');
    if(!room || room.expires<=Date.now() || (room.seats[color] && room.seats[color]!==key)){
      socket.accept();
      socket.close(!room || room.expires<=Date.now()?4004:4003,'unavailable');
      return response;
    }
    if(!room.seats[color]){
      room.seats[color]=key;
      if(room.minutes)room.start=Date.now();
      this.persist();
    }
    if(timeout(room,this.chess,Date.now()))this.persist();
    for(const old of this.ctx.getWebSockets(color)) old.close(4001,'other tab');
    this.ctx.acceptWebSocket(socket,[color]);
    socket.serializeAttachment(color);
    this.broadcast();
    return response;
  }

  broadcast(exclude) {
    const clients = this.ctx.getWebSockets().filter(s=>s!==exclude && s.readyState===1);
    const {seats,host,expires,...state}=this.room;
    for(const s of clients){
      const color=s.deserializeAttachment();
      s.send(JSON.stringify({...state,color:side(color,state.round),now:Date.now(),ready:!!(seats.w && seats.b),
        connected:clients.some(other=>other.deserializeAttachment()!==color)}));
    }
  }

  webSocketMessage(socket, raw){
    if(!this.room || this.room.expires<=Date.now()) return socket.close(4004,'expired');
    if(typeof raw!=='string'|| raw.length>128) return socket.close(1008,'invalid');
    let input;
    try{input=JSON.parse(raw);}catch{return socket.close(1008,'invalid');}
    const {seats,round}=this.room;
    if(input?.action==='viewed'){
      if(endViewing(this.room,side(socket.deserializeAttachment(),round),input.round,input.ply,Date.now())){
        this.persist();
        this.broadcast();
      }
      return;
    }
    if(!seats.w || !seats.b || !play(this.room,this.chess,side(socket.deserializeAttachment(),round),input,Date.now())){
      socket.send('invalid');return;
    }
    this.persist();
    this.broadcast();
  }

  webSocketClose(socket){if(this.room)this.broadcast(socket);}
  webSocketError(socket){socket.close(1011,'connection error');}
  async alarm(){
    if(this.room?.expires>Date.now()){
      if(timeout(this.room,this.chess,Date.now())){this.persist();this.broadcast();}
      else this.schedule();
      return;
    }
    for(const socket of this.ctx.getWebSockets())socket.close(4004,'expired');
    this.room=undefined;
    await this.ctx.storage.deleteAll();
  }
}
