export const specials=['ufo','piano','balloon','whale','magic'] as const;
export type Special=typeof specials[number];
export type Exit=Special|'pterodactyl'|'police'|'trapdoor'|'pistol';
export const titles:Record<Exit,string>={
  ufo:'НЛО • Контакт на дошці',piano:'Рояль • Останній акорд',balloon:'Повітряна куля • Без квитка',
  whale:'Кит • Море по коліна',magic:'Фокусник • Кролик замість ферзя',pterodactyl:'Птеродактиль • Обід з неба',
  police:'Поліція • Шаховий арешт',trapdoor:'Пастка • Мінус поверх',pistol:'Пістолет • Хід чорних'
};
export function chooseExit(white:boolean,r=Math.random()):Exit{
  if(!white)return 'pistol';
  if(r<.5)return 'pterodactyl';
  if(r<.75)return 'police';
  return specials[Math.min(4,Math.floor((r-.75)*20+1e-8))]!;
}
