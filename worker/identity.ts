import {createRemoteJWKSet, jwtVerify, base64url, type JWTVerifyGetKey} from 'jose';

const issuer='https://oauth.telegram.org';
const keys=createRemoteJWKSet(new URL(issuer+'/.well-known/jwks.json'));
const productionKey='e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d';
const encoder=new TextEncoder();

function identity(id:unknown,username:unknown,name:unknown,photo:unknown){
  if(typeof id==='string' && /^[1-9]\d{0,15}$/.test(id))id=Number(id);
  if(typeof id!=='number'||!Number.isSafeInteger(id)||id<=0)throw Error('Missing Telegram ID');
  const nick=typeof username==='string' && /^[a-z0-9_]{1,32}$/i.test(username)?'@'+username:'';
  const display=nick || (typeof name==='string' && name.trim().slice(0,64)) || 'Player';
  let avatar='';
  if(typeof photo==='string' && photo.length<=2048 && URL.canParse(photo)){
    const url=new URL(photo);
    if(url.protocol==='https:' && !url.username && !url.password &&
      /(^|\.)(t\.me|telegram\.org|telesco\.pe|telegram-cdn\.org|cdn-telegram\.org)$/.test(url.hostname))avatar=url.href;
  }
  return {id,profile:{name:display,avatar}};
}

export async function verifyMini(raw:string,bot:string,publicKey=productionKey){
  const fields=new URLSearchParams(raw);
  if(new Set(fields.keys()).size!==fields.size)throw Error('Duplicate field');
  const signature=base64url.decode(fields.get('signature')??'');
  fields.delete('hash');
  fields.delete('signature');
  fields.sort();
  const data=bot+':WebAppData\n'+Array.from(fields,([k,v])=>k+'='+v).join('\n');
  const age=Date.now()/1000-Number(fields.get('auth_date'));
  if(!Number.isFinite(age)||age < -30||age>600)throw Error('Expired launch');
  const key=await crypto.subtle.importKey('raw',Uint8Array.from(publicKey.match(/../g)!,x=>parseInt(x,16)),'Ed25519',false,['verify']);
  if(!await crypto.subtle.verify('Ed25519',key,new Uint8Array(signature),encoder.encode(data)))throw Error('Invalid signature');
  const user=JSON.parse(fields.get('user')??'null');
  return identity(user.id,user.username,user.first_name,user.photo_url);
}

export async function verifyLogin(token:string,bot:string,nonce:string,resolve:JWTVerifyGetKey=keys){
  if(!nonce)throw Error('Missing nonce');
  const {payload}=await jwtVerify(token,resolve,{
    issuer,audience:bot,algorithms:['RS256'],requiredClaims:['exp','iat','sub'],maxTokenAge:600
  });
  if(payload.nonce!==nonce)throw Error('Wrong nonce');
  return identity(payload.id,payload.preferred_username??payload.username,payload.name??payload.given_name,payload.picture??payload.photo_url);
}
