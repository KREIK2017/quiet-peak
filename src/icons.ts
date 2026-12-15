export const icon=(shape:string)=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;

const paths={
  back:'M20 12H4m7-7-7 7 7 7',
  undo:'M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2',
  camera:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  orbit:'M2 12a10 5 0 1 0 20 0 10 5 0 1 0-20 0M12 3v18m-3-3 3 3 3-3',
  hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4',
  moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  sound:'M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12',
  mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
  bot:'M12 3v4M5 7h14v12H5z M2 11v4m20-4v4M9 12v2m6-2v2',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  link:'M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2m4-4 2-2a4.25 4.25 0 0 0-6-6l-2 2',
  copy:'M9 9h11v12H9zM5 15H3V3h11v2',
  send:'M3 11 21 3l-5 18-5-6-3 3v-5l8-6-6 7',
  play:'M6 4v16l13-8z',
  repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  record:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  flag:'M5 21V4m0 1c6-6 8 4 15-1v10c-7 5-9-5-15 1'
};
export const glyph=(name:keyof typeof paths)=>icon(`<path d="${paths[name]}"/>`);
export const volumeIcon=(on:boolean)=>glyph(on?'sound':'mute');
export const logo='<img width="26" height="26" src="./favicon.svg" alt="">';

