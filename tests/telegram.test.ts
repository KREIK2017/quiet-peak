import {it,expect} from 'vitest';
import {telegramWebhook} from '../worker/telegram';

function call(text:string,header='testing',type='private',secret:string|undefined='testing'){
  return telegramWebhook(new Request('https://example.test/api/telegram',{
    method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':header},
    body:JSON.stringify({message:{chat:{id:123,type},text}})
  }),secret);
}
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
