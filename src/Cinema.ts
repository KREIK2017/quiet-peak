import {clipFrame,formats,type Format} from './clipFrame';
import {encodeClip,lastReel,notation,type Highlight,type Reel} from './game/highlights';
import {t} from './i18n';
import {inTelegram,shareClip} from './telegram';
import {glyph,volumeIcon} from './icons';
import type { Color,PieceSymbol } from 'chess.js';
import type { GameAudio } from './audio/GameAudio';
import type { ChessScene } from './scene/ChessScene';
import { titles } from './scene/Acts';

const shows={...titles,disbelief:t('Queen • Seriously?'),court:t('Court • King behind bars'),throne:t('Throne • Air taxi'),emotions:t('Expressions • Seven moods'),move:t('Pawn • First step'),jump:t('Knight • The leap')};
type Show=keyof typeof shows;
export function cinema(scene:ChessScene,audio:GameAudio,restore:()=>void){
  const menu=document.getElementById('menu')!;
  const shell=document.querySelector<HTMLElement>('.shell')!;
  const panel=document.createElement('aside');
  panel.className='panel cinema hidden';
  panel.innerHTML=`
    <header class="panel-heading">
      <h2>${glyph('film')}<span id="cinema-title">${t('Cinema')}</span></h2>
      <button hidden class="tool" id="copy-clip" title="${t('Copy clip link')}" aria-label="${t('Copy clip link')}">${glyph('link')}</button>
      <button class="tool" data-snapshot title="${t('Save frame as PNG')}" aria-label="${t('Save frame as PNG')}">${glyph('camera')}</button>
      <button class="tool" aria-label="${t('Sound')}" title="${t('Sound')}" id="film-audio"></button>
    </header>
    <div class="reel" id="clip-tools" hidden>
      <label>${t('Moment')}<select id="clip" aria-label="${t('Moment')}"></select></label>
      <label>${t('Video format')}<select id="format">${Object.keys(formats).map(v=>`<option>${v}</option>`).join('')}</select></label>
    </div>
    <div class="reel" id="studio-tools">
      <label>${t('Scene')}<select id="show">${Object.entries(shows).map(([v,title])=>`<option value="${v}">${title}</option>`).join('')}</select></label>
      <label>${t('Color')}<select id="cast"><option value="w">${t('White')}</option><option value="b">${t('Black')}</option></select></label>
      <label>${t('Captured piece')}<select id="role"><option value="q">${t('Queen')}</option><option value="n">${t('Knight')}</option><option value="p">${t('Pawn')}</option><option value="r">${t('Rook')}</option><option value="b">${t('Bishop')}</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${glyph('play')}${t('Watch')}</button>
      <button id="record">${glyph('record')}${t('Record')}</button>
    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">${t('Save video')}</a>
    <button hidden id="share-video">${glyph('send')}${t('Share video')}</button>
    <button hidden id="telegram-clip">${glyph('send')}${t('Share in Telegram')}</button>
    <button hidden id="last-reel">${glyph('film')}${t('Last game highlights')}</button>
    <button id="leave">${glyph('back')}${t('Back to menu')}</button>`;
  shell.append(panel);
  const get=<T extends HTMLElement>(id:string)=>panel.querySelector<T>('#'+id)!;
  const show=get<HTMLSelectElement>('show'),cast=get<HTMLSelectElement>('cast'),role=get<HTMLSelectElement>('role');
  const episode=new URLSearchParams(location.search).get('episode');
  if(episode&&Object.hasOwn(shows,episode))show.value=episode;
  const king=new Option(t('King'),'k');
  role.add(king);
  const watch=get<HTMLButtonElement>('watch'),record=get<HTMLButtonElement>('record');
  const note=panel.querySelector<HTMLElement>('.film-note')!,link=get<HTMLAnchorElement>('download');
  const supported=typeof VideoEncoder!=='undefined'||(typeof MediaRecorder!=='undefined'&&typeof scene.canvas.captureStream==='function');
  const clips=get<HTMLSelectElement>('clip'),format=get<HTMLSelectElement>('format');
  const share=get<HTMLButtonElement>('share-video'),archiveButton=get<HTMLButtonElement>('last-reel');
  let reel:Reel|undefined;
  let backToResult:(()=>void)|undefined;
  let file:File|undefined;
  const current=()=>reel?.clips[clips.selectedIndex];
  function clipName(clip:Highlight){
    const name=clip.kind==='move'?(clip.move.promotion?t('Promote pawn'):clip.move.san.includes('+')?t('Check.'):t('Move')):shows[clip.kind];
    return notation(clip)+' · '+name;
  }
  function forget(){
    if(link.href)URL.revokeObjectURL(link.href);
    file=undefined;
    link.removeAttribute('href');
    link.hidden=share.hidden=true;
    note.textContent='';
  }
  const telegram=get<HTMLButtonElement>('telegram-clip');
  telegram.onclick=()=>{
    const clip=current();
    if(clip&&reel)shareClip(encodeClip(reel,clip),notation(clip));
  };
  const copy=get<HTMLButtonElement>('copy-clip');
  copy.onclick=async()=>{
    const clip=current();
    if(!clip||!reel)return;
    const url=new URL(location.origin);
    url.pathname=location.pathname;
    url.hash='clip='+encodeClip(reel,clip);
    try{
      await navigator.clipboard.writeText(url.href);
      note.textContent=t('Link copied');
    }catch{window.prompt(t('Copy clip link'),url.href)}
  };
  share.onclick=async()=>{
    if(!file)return;
    try{await navigator.share({files:[file]})}
    catch(error){
      if(!(error instanceof DOMException&&error.name==='AbortError'))note.textContent=t('Download the video to share it.');
    }
  };
  const sound=get<HTMLButtonElement>('film-audio');
  let active=false,stopped=false;
  const leave=get<HTMLButtonElement>('leave');
  const selection=()=>[show.value as Show,cast.value as Color,role.value as PieceSymbol] as const;
  function refresh(){
    king.hidden=king.disabled=show.value!=='emotions';
    if(king.hidden && role.value==='k')role.value='q';
    const fixed=['pistol','court','throne'].includes(show.value);
    const noVictim=!(show.value in titles)&&show.value!=='emotions';
    role.parentElement!.firstChild!.textContent=show.value==='emotions'?t('Character'):t('Captured piece');
    if(fixed) cast.value=['throne','pistol'].includes(show.value)?'b':'w';
    cast.disabled=fixed||active;role.disabled=noVictim||active;
    role.parentElement!.hidden=noVictim;
    cast.parentElement!.hidden=fixed;
    sound.innerHTML=volumeIcon(audio.enabled);
    sound.setAttribute('aria-pressed',String(audio.enabled));
    record.disabled=!supported||active;
    if(!supported)note.textContent=t('This browser only supports playback.');
  }
  function prepare(){
    forget();
    refresh();watch.innerHTML=glyph('play')+t('Watch');
    preview();
  }
  function preview(){
    const clip=current();
    if(clip&&reel){
      scene.setFilmSize(formats[format.value as Format]);
      scene.setPlayerColor(reel.color);
      scene.setTheme(reel.theme);
      void scene.replay(clip,false);
      return;
    }
    scene.setPlayerColor(cast.value as Color);
    void scene.preview(...selection(),false);
  }
  async function run(save:boolean){
    if(active)return;
    active=true;stopped=false;
    const inputs=panel.querySelectorAll<HTMLButtonElement|HTMLSelectElement>('button,select');
    inputs.forEach(b=>b.disabled=save||!b.hasAttribute('data-snapshot'));
    const backLabel=leave.innerHTML;
    leave.disabled=false;
    leave.textContent=save?t('Cancel'):t('Stop');
    const clip=current();
    const play=()=>clip?scene.replay(clip):scene.preview(...selection());
    if(save)forget();
    scene.canvas.style.pointerEvents='none';
    try{
      audio.unlock();
      note.textContent=save?t('Recording…'):t('Playing…');
      panel.classList.toggle('recording',save);
      if(save){
        const {exportFilm}=await import('./Export');
        const frame=clip?await clipFrame(scene.canvas,clip):undefined;
        scene.onFrame=frame?.composite;
        if(stopped)return;
        const blob=await exportFilm({
          scene,audio,play,canvas:frame?.output??scene.canvas,
          status:message=>{note.textContent=message},stopped:()=>stopped
        });
        if(stopped)return;
        if(!blob){note.textContent=t('The browser returned no video.');return}
        if(link.href)URL.revokeObjectURL(link.href);
        const ext=blob.type.includes('mp4')?'mp4':'webm';
        link.href=URL.createObjectURL(blob);
        link.download='funny-chess-'+(clip?clip.move.lan+'-'+clip.kind:show.value)+'-'+Date.now()+'.'+ext;
        file=new File([blob],link.download,{type:blob.type.split(';')[0]});
        try{share.hidden=!navigator.canShare?.({files:[file]})}catch{share.hidden=true}
        link.textContent=t('Download')+' '+ext.toUpperCase()+' · '+(blob.size/1048576).toFixed(1)+' '+t('MB');
        link.hidden=false;
        note.textContent=t('Recording ready.')+' '+(clip?clipName(clip):shows[show.value as Show]);
      }else{
        await play();
        note.textContent=t('Playback finished.');
      }
      watch.innerHTML=glyph('repeat')+t('Replay');
    }catch{note.textContent=save?t('Recording failed. Try Chromium.'):t('Could not play this scene.')}
    finally{
      scene.onFrame=undefined;
      scene.canvas.style.pointerEvents='';
      active=false;panel.classList.remove('recording');
      scene.setCinemaStop(false);
      leave.innerHTML=backLabel;
      if(stopped){
        note.textContent='';
        watch.innerHTML=glyph('play')+t('Watch');
        preview();
      }
      scene.invalidate();
      inputs.forEach(b=>b.disabled=false);refresh();
    }
  }
  for(const input of [show,cast,role,clips,format])input.onchange=prepare;
  watch.onclick=()=>void run(false);record.onclick=()=>void run(true);
  sound.onclick=()=>{document.getElementById('sound')!.click();refresh()};
  function open(source?:Reel,onBack?:()=>void){
    reel=source;
    backToResult=onBack;
    scene.cinema=true;
    menu.classList.add('hidden');
    shell.classList.add('screening');
    panel.classList.remove('hidden');
    panel.classList.toggle('highlights',!!source);
    copy.hidden=!source;
    telegram.hidden=!source||!inTelegram;
    get('studio-tools').hidden=!!source;
    get('clip-tools').hidden=!source;
    get('cinema-title').textContent=source?t('Highlights'):t('Cinema');
    leave.innerHTML=glyph('back')+(onBack?t('Back to result'):source?t('Cinema'):t('Back to menu'));
    clips.replaceChildren();
    source?.clips.forEach((clip,i)=>clips.add(new Option((i===0?'★ ':'')+clipName(clip),String(i))));
    const previous=source?undefined:lastReel();
    archiveButton.hidden=!previous;
    archiveButton.onclick=()=>open(previous);
    if(source)format.value=innerHeight>innerWidth?'9:16':'16:9';
    prepare();
    (source?clips:show).focus();
  }
  leave.onclick=()=>{
    if(active){
      stopped=true;
      leave.disabled=true;
      scene.setCinemaStop(true);
      return;
    }
    forget();
    scene.setFilmSize();
    if(reel&&!backToResult){
      const url=new URL(location.href);
      if(url.hash.startsWith('#clip='))url.hash='';
      if(url.searchParams.get('tgWebAppStartParam')?.startsWith('clip_')){
        url.searchParams.delete('tgWebAppStartParam');
        url.searchParams.set('tg','1');
      }
      if(url.href!==location.href)history.replaceState(history.state,'',url);
      restore();open();return;
    }
    const resume=backToResult;
    reel=undefined;backToResult=undefined;
    scene.cinema=false;panel.classList.add('hidden');shell.classList.remove('screening');
    restore();
    if(resume){resume();return;}
    menu.classList.remove('hidden');document.getElementById('cinema')!.focus();
  };
  document.getElementById('cinema')!.onclick=()=>open();
  return (source:Reel,onBack?:()=>void)=>{
    open(source,onBack);
    if(onBack&&!matchMedia('(prefers-reduced-motion: reduce)').matches)void run(false);
  };
}
