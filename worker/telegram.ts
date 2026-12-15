const game='https://funny-chess.pp.ua/?tg=1';
const commands:Record<string,string>={
  start:'♟ Вітаю у Funny Chess! Тут на ферзя може чекати птеродактиль. Грай проти ШІ або запроси друга за посиланням.',
  play:'Дошка готова. Вибери колір і суперника.',
  help:'Натисни «Грати», вибери колір та час, а потім «Грати з другом». Надішли запрошення в чат. Щоб повернутися до партії, відкрий її в тому самому браузері або застосунку.'
};

export async function telegramWebhook(request:Request,secret?:string){
  if(request.method!=='POST')return new Response(null,{status:405});
  if(!secret || request.headers.get('X-Telegram-Bot-Api-Secret-Token')!==secret){
    return new Response(null,{status:403});
  }
  const update=await request.json().catch(()=>null) as {
    message?:{text?:string;chat?:{id:number;type:string}}
  }|null;
  const message=update?.message;
  const match=typeof message?.text==='string' && /^\/(start|play|help)(?:@FunnyChessGameBot)?(?:\s|$)/i.exec(message.text);
  if(!match || message?.chat?.type!=='private'||!Number.isSafeInteger(message.chat.id)){
    return new Response(null,{status:204});
  }
  return Response.json({
    method:'sendMessage',chat_id:message.chat.id,text:commands[match[1]!.toLowerCase()],
    reply_markup:{inline_keyboard:[[{text:'♟ Грати',web_app:{url:game}}]]}
  });
}
