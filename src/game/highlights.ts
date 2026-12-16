import {Chess,type Color,type Move,type Square} from 'chess.js';
import {chooseExit,isSignature,signatures,titles,type Exit} from './episodes';

export interface EventNote {
  exit?:Exit;
  queen?:Square;
}

// Keys are one-based half-moves, including moves that did not have a scene.
export type Notes=Record<number,EventNote>;
export type Highlight={
  move:Move;
  ply:number;
  kind:Exit|'disbelief'|'court'|'throne'|'move';
  exit?:Exit;
  queen?:Square;
  score:number;
};
export interface Reel {
  clips:Highlight[];
  color:Color;
  theme:'sunset'|'blue';
}

export function chooseCapture(notes:Notes,ply:number,move:Move){
  const recent:Exit[]=[];
  for(let i=ply-1;i>0 && recent.length<3;i--){
    const exit=notes[i]?.exit;
    if(exit)recent.unshift(exit);
  }
  const exit=chooseExit(move.piece,recent);
  notes[ply]={exit};
  return exit;
}

export function validNote(move:Move,note?:EventNote){
  const result:EventNote={};
  const exit=note?.exit;
  if(move.captured && typeof exit==='string' && Object.hasOwn(titles,exit) &&
    (exit!=='pistol'||move.color==='b') && (!isSignature(exit)||exit===signatures[move.piece]))result.exit=exit;
  const queen=note?.queen;
  if(typeof queen==='string'&&/^[a-h][1-8]$/.test(queen)){
    const piece=new Chess(move.after).get(queen);
    if(piece?.type==='q'&&piece.color===move.color)result.queen=queen;
  }
  return result;
}

export function highlights(moves:Move[],notes:Notes):Highlight[]{
  const clips:Highlight[]=[];
  for(const [index,move] of moves.entries()){
    const ply=index+1;
    const {exit,queen}=validNote(move,notes[ply]);
    if(exit){
      // Favour rare gags and expensive losses. A mate is also available
      // as its own clip even when the mating move was a capture.
      const gag=exit==='pterodactyl'?90:isSignature(exit)?0:48;
      const material=move.captured==='q'?52:move.captured==='r'?20:move.captured==='p'?0:10;
      const bonus=move.isEnPassant()?28:move.promotion?32:move.san.includes('+')?8:0;
      clips.push({move,ply,kind:exit,exit,score:gag+material+bonus});
    }
    if(queen)clips.push({move,ply,kind:'disbelief',queen,exit,score:75});
    if(move.san.endsWith('#')){
      clips.push({move,ply,kind:move.color==='w'?'court':'throne',exit,score:40});
    }else if(!exit&&!queen&&(move.promotion||move.san.includes('+')||move.isKingsideCastle()||move.isQueensideCastle())){
      clips.push({move,ply,kind:'move',score:move.promotion?35:-1});
    }
  }
  const last=moves.at(-1);
  if(!clips.length && last)clips.push({move:last,ply:moves.length,kind:'move',score:0});
  return clips.sort((a,b)=>b.score-a.score || b.ply-a.ply);
}

export function notation(clip:Highlight){
  return Math.ceil(clip.ply/2)+(clip.move.color==='w'?'. ':'… ')+clip.move.san;
}

const key='funny-chess-last-highlights-v1';
export function archive(moves:Move[],notes:Notes,color:Color,theme:Reel['theme']):Reel{
  const clips=highlights(moves,notes);
  if(clips.length){
    // No account data, invitation keys, tokens or video bytes.
    try{localStorage.setItem(key,JSON.stringify({moves:moves.map(m=>m.lan),notes,color,theme}))}catch{}
  }
  return {clips,color,theme};
}

export function lastReel():Reel|undefined{
  try{
    const data=JSON.parse(localStorage.getItem(key)??'null');
    if(!Array.isArray(data?.moves)||!data.moves.length||!data.notes||
      !['w','b'].includes(data.color)||!['blue','sunset'].includes(data.theme))return;
    const board=new Chess();
    const moves=data.moves.map((uci:string)=>board.move(uci));
    return {clips:highlights(moves,data.notes),color:data.color,theme:data.theme};
  }catch{return;}
}

// A recipient only gets the position and this move. Private room URLs,
// account data and the rest of the game are never part of a clip.
export function encodeClip(reel:Reel,clip:Highlight){
  const payload=[clip.move.before,clip.move.lan,clip.kind,clip.exit??'',clip.queen??'',reel.color,reel.theme];
  return btoa(payload.join('|')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}

export function decodeClip(value:string):Reel|undefined{
  if(!/^[A-Za-z0-9_-]{1,256}$/.test(value))return;
  try{
    const fields=atob(value.replaceAll('-','+').replaceAll('_','/')).split('|');
    const [fen,uci,kind,exit,queen,color,theme]=fields;
    if(fields.length!==7||!fen||!uci||!kind||!/^([a-h][1-8]){2}[qrbn]?$/.test(uci)||
      (color!=='w'&&color!=='b')||(theme!=='sunset'&&theme!=='blue'))return;
    if(!/^[1-8prnbqkPRNBQK/]+ [wb] [-KQkq]+ (-|[a-h][36]) \d{1,4} [1-9]\d{0,4}$/.test(fen))return;
    const board=new Chess(fen);
    if(board.fen()!==fen||board.board().flat().filter(Boolean).length>32)return;
    const ply=board.moveNumber()*2-(board.turn()==='w'?1:0);
    const move=board.move(uci);
    if(move.lan!==uci||move.captured==='k')return;
    const note=validNote(move,{exit:exit as Exit,queen:queen as Square});
    if((exit&&note.exit!==exit)||(queen&&note.queen!==queen))return;
    const clip=highlights([move],{1:note}).find(c=>c.kind===kind);
    if(clip&&clip.exit===(exit||undefined)&&clip.queen===(queen||undefined))return {clips:[{...clip,ply}],color,theme};
  }catch{ /* Invalid or obsolete link. */ }
}
