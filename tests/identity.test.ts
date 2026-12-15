import {it,expect} from 'vitest';
import {generateKeyPair,SignJWT,base64url} from 'jose';
import {verifyLogin,verifyMini} from '../worker/identity';

const bot='12345678';
const user={id:123456,username:'ChessPlayer',photo_url:'https://t.me/i/userpic/320/sample.jpg'};
const encoder=new TextEncoder();
async function launch(age=0){
  const pair=await crypto.subtle.generateKey({name:'Ed25519'},true,['sign','verify']) as CryptoKeyPair;
  const key=Array.from(new Uint8Array(await crypto.subtle.exportKey('raw',pair.publicKey)),n=>n.toString(16).padStart(2,'0')).join('');
  const auth_date=String(Math.floor(Date.now()/1000)-age);
  const data=bot+':WebAppData\nauth_date='+auth_date+'\nuser='+JSON.stringify(user);
  const signature=base64url.encode(new Uint8Array(await crypto.subtle.sign('Ed25519',pair.privateKey,encoder.encode(data))));
  return {key,fields:new URLSearchParams({signature,user:JSON.stringify(user),auth_date,hash:'ignored'})};
}

it('перевіряє підпис Mini App і відхиляє підміну користувача чи бота',async()=>{
  const {key,fields}=await launch();
  expect(await verifyMini(fields.toString(),bot,key)).toEqual({id:user.id,profile:{name:'@ChessPlayer',avatar:user.photo_url}});
  await expect(verifyMini(fields.toString(),'987654',key)).rejects.toThrow();
  fields.set('user',JSON.stringify({...user,id:9876}));
  await expect(verifyMini(fields.toString(),bot,key)).rejects.toThrow();
});
it('відхиляє застарілий запуск',async()=>{
  const {key,fields}=await launch(700);
  await expect(verifyMini(fields.toString(),bot,key)).rejects.toThrow();
});
it('перевіряє вебвхід, прив’язку до бота і браузера, ігнорує стороннє фото',async()=>{
  const {privateKey,publicKey}=await generateKeyPair('RS256');
  const token=await new SignJWT({id:user.id,name:'Олег',picture:'https://t.me.invalid/a',nonce:'test'})
    .setProtectedHeader({alg:'RS256'}).setIssuedAt().setExpirationTime('5m').setSubject('oidc-id')
    .setIssuer('https://oauth.telegram.org').setAudience(bot).sign(privateKey);
  const resolve=async()=>publicKey;
  const withPhoto=await new SignJWT({id:String(user.id),preferred_username:user.username,picture:'https://cdn4.telesco.pe/file/avatar.jpg',nonce:'test'})
    .setProtectedHeader({alg:'RS256'}).setIssuedAt().setExpirationTime('5m').setSubject('oidc-id')
    .setIssuer('https://oauth.telegram.org').setAudience(bot).sign(privateKey);
  expect(await verifyLogin(withPhoto,bot,'test',resolve)).toEqual({id:user.id,profile:{name:'@ChessPlayer',avatar:'https://cdn4.telesco.pe/file/avatar.jpg'}});
  expect(await verifyLogin(token,bot,'test',resolve)).toEqual({id:user.id,profile:{name:'Олег',avatar:''}});
  await expect(verifyLogin(token,bot,'bad',resolve)).rejects.toThrow();
  await expect(verifyLogin(token,'123','test',resolve)).rejects.toThrow();
});
