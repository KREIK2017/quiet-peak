import type { Chess, Color } from 'chess.js';
import {viewingMs} from './timing';
import {chooseExit,type Exit} from './episodes';

export type Action='resign'|'draw'|'accept'|'decline'|'rematch';
export interface Match {
  round:number;
  minutes:number;
  moves:{uci:string;exit?:Exit}[];
  clock:Record<Color,number>;
  start:number|null;
  offered?:Color;
  rematch?:Color;
  end?:{reason:string;winner:Color|null};
}
export function fresh(minutes=0,round=1):Match{
  return {round,minutes,moves:[],clock:{w:minutes*60000,b:minutes*60000},start:null,
    end:undefined,offered:undefined,rematch:undefined};
}
export const opposite=(color:Color)=>color==='w'?'b':'w';
export const side=(seat:Color,round:number)=>round%2?seat:opposite(seat);
export function remaining(m:Match,c:Color,now:number){
  const active=m.moves.length%2?'b':'w';
  const elapsed=m.start!==null && c===active?Math.max(0,now-m.start):0;
  return Math.max(0,m.clock[c]-elapsed);
}
export function timeout(m:Match,game:Chess,now:number){
  const c=game.turn();
  if(m.start===null || remaining(m,c,now)>0)return false;
  m.clock[c]=0;
  m.start=null;
  m.end={winner:opposite(c),reason:'Час вичерпано'};
  m.offered=undefined;
  return true;
}

export function endViewing(m:Match,color:Color,round:number,ply:number,now:number){
  if(m.start===null || m.end || m.start<=now || round!==m.round || ply!==m.moves.length ||
     color!==(ply%2?'b':'w'))return false;
  m.start=now;
  return true;
}

export function play(m:Match,game:Chess,color:Color,
  input:{round?:number;ply:number;action?:Action;uci?:string},now:number){
  if(!input || (input.round??1)!==m.round || input.ply!==m.moves.length)return false;
  const {action,uci}=input;
  if(m.end){
    if(action!=='rematch'||m.rematch===color)return false;
    if(!m.rematch)m.rematch=color;
    else {
      game.reset();
      Object.assign(m,fresh(m.minutes,m.round+1));
      if(m.minutes)m.start=now;
    }
    return true;
  }
  if(timeout(m,game,now))return true;
  const turn=game.turn();
  if(action){
    if(action==='draw'&&!m.offered){m.offered=color;return true;}
    if(action==='decline' && m.offered===opposite(color)){m.offered=undefined;return true;}
    if(action==='resign')m.end={winner:opposite(color),reason:'Здача'};
    else if(action==='accept' && m.offered===opposite(color))m.end={winner:null,reason:'За згодою гравців'};
    else return false;
    m.clock[turn]=remaining(m,turn,now);
    m.start=null;m.offered=undefined;
    return true;
  }
  if(color!==turn || typeof uci!=='string'|| !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci))return false;
  let move;
  try{move=game.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]});}
  catch{return false;}
  m.clock[turn]=remaining(m,turn,now);
  if(m.offered!==color)m.offered=undefined;
  const exit=move.captured?chooseExit(move.piece,m.moves.flatMap(m=>m.exit?[m.exit]:[])):undefined;
  m.moves.push({uci:move.lan,exit});
  if(game.isGameOver()){
    m.start=null;m.offered=undefined;
    m.end=game.isCheckmate()?{winner:color,reason:'Мат'}:{winner:null,reason:'Нічия за правилами шахів'};
  }else if(m.minutes){
    // Leave time to watch the shared animation before charging the next player.
    m.start=now+viewingMs(move,exit);
  }
  return true;
}
