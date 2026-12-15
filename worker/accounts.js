import {DurableObject} from 'cloudflare:workers';
import {verifyLogin,verifyMini} from './identity.ts';
import {welcomePlayer} from './telegram.ts';

const lifetime=7*86400;
const cookie=(key,value,age,mini=false)=>'__Host-'+key+'='+value+'; Path=/; HttpOnly; Secure; Max-Age='+age+
  (mini?'; SameSite=None; Partitioned':'; SameSite=Lax');

export class Player extends DurableObject {
  async claimWelcome(){
    return this.ctx.storage.transaction(async tx=>{
      if(!await tx.get('account'))return false;
      const state=await tx.get('welcome');
      if(state?.sent || state?.until>Date.now())return false;
      await tx.put('welcome',{until:Date.now()+30000});
      return true;
    });
  }
  async finishWelcome(sent){
    await this.ctx.storage.put('welcome',{sent});
  }
  async chatLanguage(choice){
    if(choice)await this.ctx.storage.put('chatLanguage',choice);
    return choice??await this.ctx.storage.get('chatLanguage');
  }
  async login(profile){
    const storage=this.ctx.storage;
    const token=crypto.randomUUID();
    return storage.transaction(async tx=>{
      const previous=await tx.get('account');
      const account=previous??{created:Date.now(),sessions:[]};
      account.profile=profile;
      account.sessions=account.sessions.filter(s=>s.until>Date.now()).slice(-7);
      account.sessions.push({token,until:Date.now()+lifetime*1000});
      await tx.put('account',account);
      return {token,created:!previous};
    });
  }
  async session(token,logout){
    return this.ctx.storage.transaction(async tx=>{
      const account=await tx.get('account');
      if(!account?.sessions.some(s=>s.token===token && s.until>Date.now()))return null;
      if(!logout)return account.profile;
      account.sessions=account.sessions.filter(s=>s.token!==token);
      await tx.put('account',account);
      return null;
    });
  }
}

export async function deliverWelcome(player,token,id,language){
  if(!token || !await player.claimWelcome())return;
  const sent=await welcomePlayer(token,id,language);
  await player.finishWelcome(sent);
}

export async function accountRequest(request,env,ctx){
  const headers=new Headers({'Cache-Control':'no-store'});
  const send=(data,status=200)=>Response.json(data,{headers,status});
  if(request.method!=='POST'||request.headers.get('Content-Type')!=='application/json')return send(null,400);
  const bot=String(env.TELEGRAM_CLIENT_ID??'');
  if(!/^[1-9]\d{4,15}$/.test(bot))return send({configured:false},503);
  const body=await request.json().catch(()=>null);
  const action=body?.action;
  const mini=body?.mini===true;
  const key=mini?'fc-mini':'fc-web';
  const challenge=typeof body?.challenge==='string' && /^[a-f0-9-]{36}$/.test(body.challenge)
    ? 'fc-nonce-'+body.challenge : 'fc-nonce';
  const cookies=new Map((request.headers.get('Cookie')??'').split(/;\s*/).map(s=>s.split('=')));
  const [id,token]=cookies.get('__Host-'+key)?.split('.')??[];
  const valid=/^[a-f0-9]{64}$/.test(id)&&/^[a-f0-9-]{36}$/.test(token);
  const player=id=>env.PLAYERS.get(env.PLAYERS.idFromName(id));
  if(action==='logout'){
    if(valid)await player(id).session(token,true);
    headers.append('Set-Cookie',cookie(key,'',0,mini));
    return send({});
  }
  if(action==='status'){
    if(mini && valid && !body.proof)return send({resume:true});
    // A Telegram webview can be reused by different Telegram accounts.
    if(mini && valid && typeof body.proof==='string' && body.proof.length<=16384){
      const current=await verifyMini(body.proof,bot).catch(()=>null);
      if(current && await accountId(current.id)===id && await player(id).session(token,false)){
        return send({profile:current.profile});
      }
    }else if(!mini && valid){
      const profile=await player(id).session(token,false);
      if(profile)return send({profile});
    }
    const nonce=crypto.randomUUID();
    if(!mini)headers.append('Set-Cookie',cookie(challenge,nonce,600));
    return send(mini?{}:{nonce,client_id:Number(bot),welcome:!!env.TELEGRAM_BOT_TOKEN});
  }
  if(action!=='login'||typeof body.proof!=='string'||body.proof.length>16384)return send(null,400);
  const ip=request.headers.get('CF-Connecting-IP')||'local';
  if(!(await env.CREATE_LIMIT.limit({key:'login:'+ip})).success)return send(null,429);
  let identity;
  try{
    identity=mini?await verifyMini(body.proof,bot):await verifyLogin(body.proof,bot,cookies.get('__Host-'+challenge));
  }catch(error){
    console.warn('Telegram verification failed',mini?'mini':'web',error?.code??error?.name);
    return send(null,401);
  }
  const account=await accountId(identity.id);
  const profileStore=player(account);
  const session=await profileStore.login(identity.profile);
  ctx.waitUntil(deliverWelcome(profileStore,env.TELEGRAM_BOT_TOKEN,identity.id,body.language));
  if(!mini)headers.append('Set-Cookie',cookie(challenge,'',0));
  headers.append('Set-Cookie',cookie(key,account+'.'+session.token,lifetime,mini));
  return send({profile:identity.profile,created:session.created});
}

export async function accountId(id){
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('telegram:'+id));
  return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
}
