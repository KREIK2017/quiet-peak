import {t} from './i18n';
type MiniApp={
  initData?:string;
  ready():void;
  expand():void;
  openTelegramLink?(url:string):void;
  disableVerticalSwipes?():void;
  isVersionAtLeast?(version:string):boolean;
};

declare global {
  interface Window { Telegram?:{WebApp?:MiniApp;Login?:{
    auth(options:{client_id:number;nonce:string;scope:string[];lang:string},callback:(result:{id_token?:string}|null)=>void):void
  }} }
}

const query=new URLSearchParams(location.search);
const launch=query.get('tgWebAppStartParam');
export const inTelegram=query.get('tg')==='1' || query.has('tgWebAppStartParam') ||
  new URLSearchParams(location.hash.slice(1)).has('tgWebAppVersion');

// A launch parameter is only an invitation. The server still assigns and verifies seats.
export const invitedRoom=query.get('room') ||
  (launch?.startsWith('room_')?launch.slice(5):null);

export const launchMode=inTelegram && !invitedRoom ? query.get('mode') : null;

export function startTelegram(){
  if(!inTelegram)return;
  document.documentElement.classList.add('telegram');
  const ready=()=>{
    const app=window.Telegram?.WebApp;
    if(!app)return;
    app.ready();
    app.expand();
    if(app.isVersionAtLeast?.('7.7'))app.disableVerticalSwipes?.();
  };
  if(window.Telegram?.WebApp)ready();
  else document.getElementById('telegram-sdk')?.addEventListener('load',ready,{once:true});
}

export function inviteLink(id:string){
  return 'https://t.me/FunnyChessGameBot?startapp=room_'+encodeURIComponent(id);
}

export function shareRoom(id:string){
  const params=new URLSearchParams({url:inviteLink(id),text:t('♟ Play Funny Chess with me! I’m waiting at the board.')});
  const url='https://t.me/share/url?'+params;
  const app=window.Telegram?.WebApp;
  if(app?.openTelegramLink && app.isVersionAtLeast?.('6.1'))app.openTelegramLink(url);
  else window.open(url,'_blank','noopener,noreferrer');
}
