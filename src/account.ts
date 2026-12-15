import {t,language} from './i18n';
import {inTelegram} from './telegram';

type Profile={name:string;avatar:string};
type Reply={profile?:Profile;nonce?:string;client_id?:number;resume?:boolean};

export function bindAccount(){
  const panel=document.getElementById('account')!;
  const button=document.querySelector<HTMLButtonElement>('#login')!;
  const nick=document.getElementById('nick')!;
  const portrait=document.getElementById('portrait')!;
  const note=document.getElementById('account-note')!;
  const mini=inTelegram;
  const initData=()=>window.Telegram?.WebApp?.initData;
  async function request(action:string,proof?:string):Promise<Reply>{
    const res=await fetch('/api/account',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({action,mini,proof}),signal:AbortSignal.timeout(10000)});
    if(!res.ok)throw Error('Account unavailable');
    return res.json();
  }

  function render(profile?:Profile){
    panel.hidden=false;
    button.disabled=false;
    nick.textContent=profile?.name??t('Guest');
    note.textContent=profile?'':t('First sign-in creates a profile with your name and photo.');
    button.textContent=profile?t('Sign out'):t('Sign in with Telegram');
    portrait.hidden=!profile;
    portrait.replaceChildren();
    if(profile){
      const initial=Array.from(profile.name.replace(/^@/,''))[0]?.toUpperCase()??'♟';
      portrait.textContent=initial;
      if(profile.avatar){
        const img=new Image();
        img.alt='';
        img.referrerPolicy='no-referrer';
        img.onerror=()=>{if(img.parentNode===portrait)portrait.textContent=initial};
        img.src=profile.avatar;
        portrait.replaceChildren(img);
      }
    }
  }

  async function login(proof?:string){
    if(!proof){
      note.textContent=mini?t('Reopen the game via @FunnyChessGameBot.'):t('Sign-in canceled.');
      return;
    }
    button.disabled=true;
    try{
      const {profile}=await request('login',proof);
      if(!profile)throw Error();
      showPlayer(profile);
    }catch{
      button.disabled=false;
      note.textContent=t('Sign-in failed. Reopen the game and try again.');
    }
  }

  function showPlayer(profile:Profile){
    render(profile);
    button.onclick=async()=>{
      button.disabled=true;
      try{
        await request('logout');
        panel.hidden=true;
        await setup();
      }catch{
        note.textContent=t('Could not sign out. Try again.');
        button.disabled=false;
      }
    };
  }

  async function setup(){
    let result=await request('status');
    if(mini && result.resume && initData())result=await request('status',initData());
    if(result.profile)return showPlayer(result.profile);
    if(mini){
      render();
      button.onclick=()=>void login(initData());
      return;
    }
    const {client_id,nonce}=result;
    if(!client_id||!nonce)return;
    const ready=()=>{
      render();
      button.onclick=()=>window.Telegram?.Login?.auth({client_id,nonce,scope:['profile'],lang:language},
        result=>void login(result?.id_token));
    };
    if(window.Telegram?.Login)return ready();
    const sdk=document.createElement('script');
    sdk.src='https://oauth.telegram.org/js/telegram-login.js?6';
    sdk.onload=ready;
    sdk.onerror=()=>{render();note.textContent=t('Telegram is unavailable. You can play as a guest.');button.disabled=true};
    document.head.append(sdk);
  }
  const start=()=>void setup().catch(()=>{panel.hidden=true});
  const sdk=document.getElementById('telegram-sdk');
  if(mini && sdk && !window.Telegram?.WebApp)sdk.addEventListener('load',start,{once:true});
  else start();
}
