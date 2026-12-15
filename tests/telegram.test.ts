import {it,expect} from 'vitest';
import {telegramWebhook} from '../worker/telegram';

function call(text:string,header='testing',type='private',secret:string|undefined='testing',preference?:Parameters<typeof telegramWebhook>[2]){
  return telegramWebhook(new Request('https://example.test/api/telegram',{
    method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':header},
    body:JSON.stringify({message:{chat:{id:123,type},text}})
  }),secret,preference);
}
it('offers all three languages and remembers the selection',async()=>{
  const menu=await (await call('/language')).json();
  expect(menu.reply_markup.keyboard[0].map((x:{text:string})=>x.text)).toEqual(['English','Українська','Русский']);
  let saved:'en'|'uk'|'ru'|undefined;
  const send=(text:string)=>call(text,'testing','private','testing',async(_,choice)=>saved=choice??saved);
  for(const [label,code,play] of [['Українська','uk','Грати'],['Русский','ru','Играть'],['English','en','Play']] as const){
    await send(label);
    const reply=await (await send('/start')).json();
    expect(reply.reply_markup.inline_keyboard[0][0]).toEqual({text:play,web_app:{url:'https://funny-chess.pp.ua/?tg=1&lang='+code}});
  }
});
it('відхиляє запити без налаштованого або з неправильним секретом',async()=>{
  expect((await call('/start','bad')).status).toBe(403);
  expect((await call('/start','','private','')).status).toBe(403);
});
it.each(['/start','/play','/help@FunnyChessGameBot','/start invite'])('%s відкриває гру',async text=>{
  const response=await call(text);
  expect(await response.json()).toMatchObject({method:'sendMessage',chat_id:123,
    reply_markup:{inline_keyboard:[
      [{web_app:{url:'https://funny-chess.pp.ua/?tg=1'}}],
      [{web_app:{url:'https://funny-chess.pp.ua/?tg=1&mode=friend'}},
       {web_app:{url:'https://funny-chess.pp.ua/?tg=1&mode=cinema'}}]
    ]}});
});
it('ігнорує групи й невідомі команди',async()=>{
  expect((await call('/help','testing','group')).status).toBe(204);
  expect((await call('/startOther')).status).toBe(204);
});
