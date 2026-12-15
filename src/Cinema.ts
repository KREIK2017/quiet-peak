import {glyph,volumeIcon} from './icons';
import type { Color,PieceSymbol } from 'chess.js';
import type { GameAudio } from './audio/GameAudio';
import type { ChessScene } from './scene/ChessScene';
import { titles } from './scene/Acts';

const shows={...titles,court:'Суд • Король за ґратами',throne:'Трон • Авіатаксі',emotions:'Емоції • Шість настроїв',move:'Пішак • Перший крок',jump:'Кінь • Стрибок'};
type Show=keyof typeof shows;
function capture(canvas:HTMLCanvasElement,audio:GameAudio){
  const stream=canvas.captureStream(30);
  const mix=audio.recording();
  mix?.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
  const close=()=>{mix?.close();stream.getTracks().forEach(t=>t.stop());};
  try{
    const mimeType=['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));
    if(!mimeType)throw Error('format');
    const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:6000000});
    const blocks:Blob[]=[];
    const done=new Promise<Blob|undefined>(resolve=>{
      recorder.ondataavailable=e=>{if(e.data.size)blocks.push(e.data)};
      recorder.onerror=()=>resolve(undefined);
      recorder.onstop=()=>resolve(blocks.length?new Blob(blocks,{type:mimeType}):undefined);
    });
    recorder.start();
    return async()=>{
      try{
        if(recorder.state!=='inactive')recorder.stop();
        return await done;
      }finally{close()}
    };
  }catch(e){close();throw e}
}

export function cinema(scene:ChessScene,audio:GameAudio,restore:()=>void){
  const menu=document.getElementById('menu')!;
  const shell=document.querySelector<HTMLElement>('.shell')!;
  const panel=document.createElement('aside');
  panel.className='panel cinema hidden';
  panel.innerHTML=`
    <header class="panel-heading">
      <h2>${glyph('film')}Кінотеатр</h2>
      <button class="tool" data-snapshot title="Зберегти кадр PNG" aria-label="Зберегти кадр PNG">${glyph('camera')}</button>
      <button class="tool" aria-label="Звук" title="Звук" id="film-audio"></button>
    </header>
    <div class="reel">
      <label>Епізод<select id="show">${Object.entries(shows).map(([v,title])=>`<option value="${v}">${title}</option>`).join('')}</select></label>
      <label>Колір<select id="cast"><option value="w">Білі</option><option value="b">Чорні</option></select></label>
      <label>Кого забирають<select id="role"><option value="q">Ферзь</option><option value="n">Кінь</option><option value="p">Пішак</option><option value="r">Тура</option><option value="b">Слон</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${glyph('play')}Переглянути</button>
      <button id="record">${glyph('record')}Записати</button>

    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">Зберегти відео</a>
    <button id="leave">${glyph('back')}До меню</button>`;
  shell.append(panel);
  const get=<T extends HTMLElement>(id:string)=>panel.querySelector<T>('#'+id)!;
  const show=get<HTMLSelectElement>('show'),cast=get<HTMLSelectElement>('cast'),role=get<HTMLSelectElement>('role');
  const watch=get<HTMLButtonElement>('watch'),record=get<HTMLButtonElement>('record');
  const note=panel.querySelector<HTMLElement>('.film-note')!,link=get<HTMLAnchorElement>('download');
  const supported=typeof MediaRecorder!=='undefined'&&typeof scene.canvas.captureStream==='function';
  const sound=get<HTMLButtonElement>('film-audio');
  let active=false;
  const selection=()=>[show.value as Show,cast.value as Color,role.value as PieceSymbol] as const;
  function refresh(){
    const fixed=['pistol','court','throne'].includes(show.value);
    const noVictim=!(show.value in titles)&&show.value!=='emotions';
    role.parentElement!.firstChild!.textContent=show.value==='emotions'?'Персонаж':'Кого забирають';
    if(fixed) cast.value=['throne','pistol'].includes(show.value)?'b':'w';
    cast.disabled=fixed||active;role.disabled=noVictim||active;
    role.parentElement!.hidden=noVictim;
    cast.parentElement!.hidden=fixed;
    sound.innerHTML=volumeIcon(audio.enabled);
    sound.setAttribute('aria-pressed',String(audio.enabled));
    record.disabled=!supported||active;
    if(!supported)note.textContent='У цьому браузері доступний лише перегляд.';
  }
  function prepare(){
    refresh();watch.innerHTML=glyph('play')+'Переглянути';
    scene.setPlayerColor(cast.value as Color);
    void scene.preview(...selection(),false);
  }
  async function run(save:boolean){
    if(active)return;
    active=true;
    const inputs=panel.querySelectorAll<HTMLButtonElement|HTMLSelectElement>('button,select');
    inputs.forEach(b=>b.disabled=save||!b.hasAttribute('data-snapshot'));
    let finish:ReturnType<typeof capture>|undefined;
    try{
      audio.unlock();
      note.textContent=save?'Триває запис…':'Триває показ…';
      panel.classList.toggle('recording',save);
      let rendered:Blob|undefined;
      if(save){
        const {exportFilm}=await import('./Export');
        rendered=await exportFilm(scene,audio,()=>scene.preview(...selection()),n=>{
          note.textContent='Створюємо MP4 · '+n+' кадрів';
        }).catch(e=>{console.warn('Покадровий експорт недоступний',e);return undefined});
        if(rendered)finish=async()=>rendered;
        else{
          note.textContent='Запис у реальному часі…';
          finish=capture(scene.canvas,audio);
        }
      }
      if(!rendered)await scene.preview(...selection());
      watch.innerHTML=glyph('repeat')+'Повторити';
      note.textContent='Показ завершено.';
      if(save)await new Promise(r=>setTimeout(r,370));
    }catch{note.textContent=save?'Не вдалося записати відео. Спробуйте Chromium.':'Не вдалося показати сцену.'}
    finally{
      if(finish){
        const blob=await finish().catch(()=>undefined);
        if(blob){
          if(link.href)URL.revokeObjectURL(link.href);
          const ext=blob.type.includes('mp4')?'mp4':'webm';
          link.href=URL.createObjectURL(blob);
          link.download='funny-chess-'+show.value+'-'+Date.now()+'.'+ext;
          link.textContent='Завантажити '+ext.toUpperCase()+' · '+(blob.size/1048576).toFixed(1)+' МБ';
          link.hidden=false;
          note.textContent='Запис готовий. '+shows[show.value as Show];
        }else note.textContent='Браузер не повернув відео.';
      }
      active=false;panel.classList.remove('recording');
      inputs.forEach(b=>b.disabled=false);refresh();
    }
  }
  for(const input of [show,cast,role])input.onchange=prepare;
  watch.onclick=()=>void run(false);record.onclick=()=>void run(true);
  sound.onclick=()=>{document.getElementById('sound')!.click();refresh()};
  get('leave').onclick=()=>{
    if(active)return;
    scene.cinema=false;panel.classList.add('hidden');shell.classList.remove('screening');
    restore();menu.classList.remove('hidden');document.getElementById('cinema')!.focus();
  };
  document.getElementById('cinema')!.onclick=()=>{
    scene.cinema=true;menu.classList.add('hidden');shell.classList.add('screening');
    panel.classList.remove('hidden');prepare();show.focus();
  };
}

