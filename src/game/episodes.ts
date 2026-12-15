import {t} from '../i18n';
export const specials=['ufo','piano','balloon','whale','magic'] as const;
export type Special=typeof specials[number];
export type Exit=Special|'pterodactyl'|'police'|'trapdoor'|'pistol';
export const titles:Record<Exit,string>={
  ufo:t('UFO • First contact'),piano:t('Piano • The final chord'),balloon:t('Balloon • No ticket'),
  whale:t('Whale • Making waves'),magic:t('Magician • A rabbit for a queen'),pterodactyl:t('Pterodactyl • Lunch from above'),
  police:t('Police • Under arrest'),trapdoor:t('Trapdoor • Going down'),pistol:t('Pistol • Black to move')
};
export function chooseExit(white:boolean,r=Math.random()):Exit{

  if(r<.5)return 'pterodactyl';
  if(r<.75)return white || r<.625?'police':'trapdoor';
  return specials[Math.min(4,Math.floor((r-.75)*20+1e-8))]!;
}
