import type {PieceSymbol} from 'chess.js';
import {t} from '../i18n';
export const specials=['ufo','piano','balloon','whale','magic'] as const;
export type Special=typeof specials[number];
export const signatures={p:'shield',b:'whistle',r:'charge',n:'gallop',k:'slap',q:'judgement'} as const;
export type Signature=typeof signatures[PieceSymbol];
export function isSignature(kind:string):kind is Signature{
  return Object.values(signatures).some(value=>value===kind);
}
export type Exit=Signature|Special|'pterodactyl'|'police'|'trapdoor'|'pistol';
export const titles:Record<Exit,string>={
  shield:t('Pawn • Shield and club'),whistle:t('Bishop • On the whistle'),charge:t('Rook • Bull rush'),
  gallop:t('Knight • Full gallop'),slap:t('King • Royal slap'),judgement:t('Queen • Divine judgement'),
  ufo:t('UFO • First contact'),piano:t('Piano • The final chord'),balloon:t('Balloon • No ticket'),
  whale:t('Whale • Making waves'),magic:t('Magician • A rabbit for a queen'),pterodactyl:t('Pterodactyl • Lunch from above'),
  police:t('Police • Under arrest'),trapdoor:t('Trapdoor • Going down'),pistol:t('Pistol • Black to move')
};

// Both local play and the room server use the same three-capture cooldown.
export function chooseExit(piece:PieceSymbol,recent:Exit[]=[],r=Math.random()):Exit{
  const main=signatures[piece];
  const chance=recent.at(-1)===main?0:.76;
  if(r<chance)return main;
  const cooldown=recent.slice(-3);
  const limit=cooldown.includes('pterodactyl')?1:.97;
  if(r>=limit && limit<1)return 'pterodactyl';
  const pool:Exit[]=[...specials,'police','trapdoor'];
  const options=pool.filter(x=>!cooldown.includes(x));
  return options[Math.min(options.length-1,Math.floor((r-chance)/(limit-chance)*options.length))]!;
}
