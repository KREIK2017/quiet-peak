import {test,expect} from '@playwright/test';

test('сервер відхиляє ходи без черги, перевіряє правила і синхронізує епізод',async({page})=>{
  await page.goto('/favicon.svg');
  const result=await page.evaluate(async()=>{
    const white=crypto.randomUUID();
    const response=await fetch('/api/rooms',{method:'POST',headers:{'X-Seat':white,'X-Color':'w','X-Minutes':'3'}});
    const {id}=await response.json();
    const url='ws://'+location.host+'/api/rooms/'+id;
    const a=new WebSocket(url,white);
    const read=(socket:WebSocket)=>new Promise<string>(resolve=>{
      socket.addEventListener('message',e=>resolve(e.data),{once:true});
    });
    const send=(socket:WebSocket,uci:string,ply:number)=>socket.send(JSON.stringify({uci,ply}));
    await read(a);
    send(a,'e2e4',0);
    const alone=await read(a);
    const b=new WebSocket(url,crypto.randomUUID());
    await Promise.all([read(a),read(b)]);
    send(b,'d7d5',0);
    const wrong=await read(b);
    send(a,'e2e6',0);
    const illegal=await read(a);
    send(a,'e2e4',0);
    await Promise.all([read(a),read(b)]);
    send(b,'d7d5',0);
    const stale=await read(b);
    send(b,'d7d5',1);
    await Promise.all([read(a),read(b)]);
    send(a,'e4d5',2);
    const both=await Promise.all([read(a),read(b)]);
    b.send(JSON.stringify({action:'viewed',round:1,ply:3}));
    const viewed=await Promise.all([read(a),read(b)]);
    send(b,'d8d5',3);
    const black=await Promise.all([read(a),read(b)]);
    a.send('ping');
    const pong=await read(a);
    a.close();b.close();
    return {alone,wrong,illegal,stale,pong,deadline:JSON.parse(both[0]!).start,started:viewed.map(s=>JSON.parse(s).start),states:both.map(s=>JSON.parse(s).moves),black:black.map(s=>JSON.parse(s).moves)};
  });
  expect(result).toMatchObject({alone:'invalid',wrong:'invalid',illegal:'invalid',stale:'invalid',pong:'pong'});
  expect(result.started[0]).toBeLessThan(result.deadline);
  expect(result.started[0]).toEqual(result.started[1]);
  expect(result.states[0]).toEqual(result.states[1]);
  expect(result.states[0][2]).toMatchObject({uci:'e4d5',exit:expect.any(String)});
  expect(result.black[0]).toEqual(result.black[1]);
  expect(result.black[0][3]).toMatchObject({uci:'d8d5',exit:expect.any(String)});
  expect(result.black[0][3].exit).not.toBe('pistol');
});
