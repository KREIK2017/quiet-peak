import { DurableObject } from 'cloudflare:workers';
import { Chess } from 'chess.js';
import { chooseExit } from '../src/game/episodes.ts';

const day = 86400000;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const reply = (data, status=200) => Response.json(data, {status, headers:{'Cache-Control':'no-store'}});

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if(request.headers.get('Origin') !== url.origin) return reply(null,403);
    const create = request.method === 'POST' && url.pathname === '/api/rooms';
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
      for(const {uci} of this.room?.moves ?? []) this.chess.move(uci);
    });
  }

  persist(){
    this.room.expires = Date.now()+day;
    this.ctx.storage.put('room',this.room);
    this.ctx.storage.setAlarm(this.room.expires);
  }

  fetch(request) {
    // The invite contains only the room id. A separate credential stays in each browser.
    if(request.method === 'POST'){
      const key = request.headers.get('X-Seat');
      const host = request.headers.get('X-Color');
      if(!uuid.test(key) || !['w','b'].includes(host) || this.room) return reply(null,400);
      this.room = {host, seats:{[host]:key}, moves:[]};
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
      this.persist();
    }
    for(const old of this.ctx.getWebSockets(color)) old.close(4001,'other tab');
    this.ctx.acceptWebSocket(socket,[color]);
    socket.serializeAttachment(color);
    this.broadcast();
    return response;
  }

  broadcast(exclude) {
    const clients = this.ctx.getWebSockets().filter(s=>s!==exclude && s.readyState===1);
    const {seats,moves}=this.room;
    for(const s of clients){
      const color=s.deserializeAttachment();
      s.send(JSON.stringify({color, moves, ready:!!(seats.w && seats.b),
        connected:clients.some(other=>other.deserializeAttachment()!==color)}));
    }
  }

  webSocketMessage(socket, raw){
    if(!this.room || this.room.expires<=Date.now()) return socket.close(4004,'expired');
    if(typeof raw!=='string'|| raw.length>128) return socket.close(1008,'invalid');
    let input;
    try{input=JSON.parse(raw);}catch{return socket.close(1008,'invalid');}
    const {seats,moves}=this.room;
    if(!seats.w || !seats.b || socket.deserializeAttachment()!==this.chess.turn() ||
      input?.ply!==moves.length || typeof input.uci!=='string' ||
      !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(input.uci) || this.chess.isGameOver()){
      socket.send('invalid');return;
    }
    let move;
    try{
      const u=input.uci;
      move=this.chess.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
    }catch{socket.send('invalid');return;}
    moves.push({uci:move.lan,exit:move.captured?chooseExit(move.color==='w'):undefined});
    this.persist();
    this.broadcast();
  }

  webSocketClose(socket){if(this.room)this.broadcast(socket);}
  webSocketError(socket){socket.close(1011,'connection error');}
  async alarm(){
    if(this.room?.expires>Date.now())return;
    for(const socket of this.ctx.getWebSockets())socket.close(4004,'expired');
    this.room=undefined;
    await this.ctx.storage.deleteAll();
  }
}
