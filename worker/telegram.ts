const game='https://funny-chess.pp.ua/?tg=1';
type Lang='en'|'uk'|'ru';
const welcome={
  en:'Welcome to the Funny Chess team! ♟ Your profile is ready. Keep an eye on your queen. 🎈',
  uk:'Вітаємо в команді Funny Chess! ♟ Твій профіль готовий. І не спускай очей із ферзя. 🎈',
  ru:'Добро пожаловать в команду Funny Chess! ♟ Твой профиль готов. Не спускай глаз с ферзя. 🎈'
};

export async function welcomePlayer(token:string,chat:number,language:unknown){
  const lang=language==='uk'||language==='ru'?language:'en';
  try{
    const response=await fetch('https://api.telegram.org/bot'+token+'/sendMessage',{
      method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',
      signal:AbortSignal.timeout(6000),
      body:JSON.stringify({chat_id:chat,text:welcome[lang],reply_markup:{inline_keyboard:[
        [{text:messages[lang].playButton,web_app:{url:game+'&lang='+lang}}]
      ]}})
    });
    const result=await response.json() as {ok?:boolean;error_code?:number};
    if(response.ok && result.ok===true)return true;
    console.warn('Welcome message rejected',result.error_code??response.status);
  }catch{console.warn('Welcome message unavailable')}
  return false;
}
type Preference=(chat:number,choice?:Lang,start?:boolean)=>Promise<Lang|undefined>;
const choices={English:'en','Українська':'uk','Русский':'ru'} as const;
const messages={
  en:{
    start:'You just lost your queen. Now she’s floating away in a hot air balloon. 🎈\n\nReady for a game?',
    play:'Choose your color and opponent.',
    help:'Tap “Play with a friend”, choose a color and time, then tap “Create room”. Send the link to your friend. To return to the game, use the same browser or app.',
    playButton:'Play',friend:'Play with a friend',cinema:'Cinema',language:'Choose a language'
  },
  uk:{
    start:'У Funny Chess ферзя можна втратити за один хід. А потім побачити, як він відлітає на повітряній кулі. 🎈\n\nЗіграємо?',
    play:'Обери колір і суперника.',
    help:'Натисни «Грати з другом», вибери колір і час, потім натисни «Створити кімнату». Надішли посилання другу. Щоб повернутися до партії, відкрий гру в тому самому браузері або застосунку.',
    playButton:'Грати',friend:'Грати з другом',cinema:'Кінотеатр',language:'Обери мову'
  },
  ru:{
    start:'Ты только что потерял ферзя. А теперь он улетает на воздушном шаре. 🎈\n\nСыграем?',
    play:'Выбери цвет и соперника.',
    help:'Нажми «Играть с другом», выбери цвет и время, затем нажми «Создать комнату». Отправь ссылку другу. Чтобы вернуться к партии, открой игру в том же браузере или приложении.',
    playButton:'Играть',friend:'Играть с другом',cinema:'Кинотеатр',language:'Выбери язык'
  }
};

export async function telegramWebhook(request:Request,secret?:string,preference?:Preference){
  if(request.method!=='POST')return new Response(null,{status:405});
  if(!secret || request.headers.get('X-Telegram-Bot-Api-Secret-Token')!==secret){
    return new Response(null,{status:403});
  }
  const update=await request.json().catch(()=>null) as {
    message?:{text?:string;chat?:{id:number;type:string}}
  }|null;
  const message=update?.message;
  const text=message?.text;
  if(typeof text!=='string'||message?.chat?.type!=='private'||!Number.isSafeInteger(message.chat.id)){
    return new Response(null,{status:204});
  }
  const chat_id=message.chat.id;
  const command=/^\/(start|play|help|language|en|uk|ru)(?:@FunnyChessGameBot)?(?:\s|$)/i.exec(text)?.[1]?.toLowerCase();
  const choice=command==='en'||command==='uk'||command==='ru'?command:
    Object.hasOwn(choices,text)?choices[text as keyof typeof choices]:undefined;
  if(!command&&!choice)return new Response(null,{status:204});
  const saved=await preference?.(chat_id,choice,command==='start');
  const lang=choice??saved;
  const m=messages[lang??'en'];
  const reply={method:'sendMessage',chat_id};
  if(command==='language')return Response.json({...reply,text:m.language,reply_markup:{
    keyboard:[Object.keys(choices).map(text=>({text}))],resize_keyboard:true,one_time_keyboard:true
  }});
  const url=game+(lang?'&lang='+lang:'');
  const body=command==='help'?m.help:command==='play'?m.play:m.start;
  return Response.json({...reply,text:body+'\n\n/language · English · Українська · Русский',
    reply_markup:{inline_keyboard:[
      [{text:m.playButton,web_app:{url}}],
      [{text:m.friend,web_app:{url:url+'&mode=friend'}},
       {text:m.cinema,web_app:{url:url+'&mode=cinema'}}]
    ]}
  });
}
