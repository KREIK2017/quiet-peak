import {it,expect,vi} from 'vitest';
import {generateKeyPair,exportJWK,SignJWT} from 'jose';

vi.mock('cloudflare:workers',()=>({DurableObject:class{
  ctx:{storage:Map<string,unknown>};
  constructor(ctx:{storage:Map<string,unknown>}){this.ctx=ctx}
}}));
// @ts-expect-error Worker entry points are JavaScript.
import {accountRequest,Player,deliverWelcome} from '../worker/accounts.js';

function createPlayer(){
  const storage=new Map();
  return new Player({storage:{put:(key:string,data:unknown)=>storage.set(key,data),transaction:(fn:Function)=>fn({
    get:(key:string)=>structuredClone(storage.get(key)),put:(key:string,data:unknown)=>storage.set(key,data)
  })}});
}

it('skips guests and retries missed welcomes until Telegram confirms',async()=>{
  const player=createPlayer();
  const post=vi.fn().mockResolvedValueOnce(Response.json({ok:false,error_code:403},{status:403}))
    .mockResolvedValueOnce(Response.json({ok:true}));
  vi.stubGlobal('fetch',post);
  const deliver=(token='test')=>deliverWelcome(player,token,123,'uk');
  try{
    await deliver();
    await player.login({name:'Tester',avatar:''});
    await deliver('');
    expect(post).not.toHaveBeenCalled();
    await deliver();
    await deliver();
    await deliver();
    expect(post).toHaveBeenCalledTimes(2);
  }finally{vi.unstubAllGlobals()}
});

it('restores a signed profile across tabs and welcomes only once',async()=>{
  const player=createPlayer();
  const bot='9267726373';
  const env={TELEGRAM_CLIENT_ID:bot,TELEGRAM_BOT_TOKEN:'test-only',
    CREATE_LIMIT:{limit:()=>({success:true})},PLAYERS:{idFromName:(id:string)=>id,get:()=>player}};
  const {publicKey,privateKey}=await generateKeyPair('RS256');
  const jwk=await exportJWK(publicKey);
  const sent:Array<{chat_id:number;text:string}>=[];
  vi.stubGlobal('fetch',async(url:string,init:RequestInit)=>{
    if(String(url).endsWith('/jwks.json'))return Response.json({keys:[{...jwk,kid:'test'}]});
    if(String(url).endsWith('/sendMessage'))sent.push(JSON.parse(String(init.body)));
    return Response.json({ok:true});
  });
  const cookies=new Map<string,string>();
  const pending:Promise<void>[]=[];
  const request=async(action:string,challenge:string,proof?:string)=>{
    const req=new Request('https://example.test/api/account',{method:'POST',
      headers:{'Content-Type':'application/json',Cookie:Array.from(cookies,([k,v])=>k+'='+v).join('; ')},
      body:JSON.stringify({action,challenge,proof,language:'uk'})});
    const response=await accountRequest(req,env,{waitUntil:(p:Promise<void>)=>pending.push(p)});
    for(const entry of response.headers.getSetCookie()){
      const [k,v]=entry.split(';')[0]!.split('=');
      if(v)cookies.set(k!,v);else cookies.delete(k!);
    }
    expect(response.status).toBe(200);
    return response.json();
  };
  const tab=crypto.randomUUID();
  try{
    for(const first of [true,false]){
      const {nonce}=await request('status',tab);
      await request('status',crypto.randomUUID());
      const proof=await new SignJWT({nonce,id:'123456789',preferred_username:'ChessPlayer',picture:'https://t.me/i/userpic/320/sample.jpg'})
        .setProtectedHeader({alg:'RS256',kid:'test'}).setIssuedAt().setExpirationTime('5m')
        .setSubject('oidc-id').setIssuer('https://oauth.telegram.org').setAudience(bot).sign(privateKey);
      const result=await request('login',tab,proof);
      expect(result.created).toBe(first);
      expect((await request('status',tab)).profile).toEqual({name:'@ChessPlayer',avatar:'https://t.me/i/userpic/320/sample.jpg'});
      await request('logout',tab);
      expect((await request('status',tab)).profile).toBeUndefined();
    }
    await Promise.all(pending);
    expect(sent).toHaveLength(1);
    expect(sent[0]!.chat_id).toBe(123456789);
    expect(sent[0]!.text).toContain('Вітаємо в команді');
  }finally{vi.unstubAllGlobals()}
});
