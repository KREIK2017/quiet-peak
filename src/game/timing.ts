import type {Move} from 'chess.js';
import {isSignature,type Exit} from './episodes';

export const duelMs={shield:2220,slap:2810,whistle:2930,charge:2490,gallop:2860,judgement:3920};
export const cutAt={shield:.774,slap:.844};

// Upper bound for the next player's free viewing time. The client can
// surrender unused time, but can never extend the server deadline.
export function viewingMs(move:Move,exit?:Exit){
  if(!exit)return move.piece==='n'?1200:600;
  const cameraReturn=740,buffer=350;
  if(isSignature(exit))return 720+duelMs[exit]+(move.isEnPassant()?374:0)+cameraReturn+buffer;
  const extra=exit==='trapdoor'?720:exit==='pterodactyl'?2050:exit==='pistol'?390:2850;
  const hand=move.piece==='p'?'shield':move.piece==='k'?'slap':null;
  if(hand && exit!=='pistol'){
    return 720+Math.ceil(duelMs[hand]*cutAt[hand])+390+extra+292+330+cameraReturn+buffer;
  }
  const jump=move.piece==='n'?550:440;
  const distance=Math.hypot(move.from.charCodeAt(0)-move.to.charCodeAt(0),move.from.charCodeAt(1)-move.to.charCodeAt(1));
  const slide=move.color==='w' && distance>1.05;
  return (slide?jump:0)+680+(move.color==='w'?1150:1080)+390+extra+530+330+cameraReturn+buffer;
}
