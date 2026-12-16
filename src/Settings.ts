import {t} from './i18n';
import {icon} from './icons';
import type {ChessScene} from './scene/ChessScene';
import type {GameAudio} from './audio/GameAudio';

const key='funny-chess-playback-v1';
const modes={full:t('Full'),fast:t('Fast ×2'),moves:t('Moves only'),off:t('Off')};
const sliders=icon('<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>');
export const settingsButton=`<button class="tool preferences" title="${t('Settings')}" aria-label="${t('Settings')}" aria-haspopup="dialog">${sliders}</button>`;

export function bindSettings(scene:ChessScene,audio:GameAudio){
  try{
    const saved=JSON.parse(localStorage.getItem(key)??'{}');
    if(typeof saved.motion==='string' && Object.hasOwn(modes,saved.motion))scene.motion=saved.motion;
    scene.finales=saved.finales!==false;
    scene.reactions=saved.reactions!==false;
    scene.drama=saved.drama!==false;
    audio.enabled=saved.sound!==false;
  }catch{ /* Browser storage is optional. */ }
  const dialog=document.createElement('dialog');
  dialog.className='modal-card preferences-panel';
  dialog.setAttribute('aria-labelledby','settings-title');
  dialog.innerHTML=`
    <h2 id="settings-title">${t('Settings')}</h2>
    <label>${t('Animations')}<select id="motion">${Object.entries(modes).map(([v,name])=>`<option value="${v}">${name}</option>`).join('')}</select></label>
    <label>${t('Final scenes')}<input type="checkbox" id="finales"></label>
    <label>${t('Idle reactions')}<input type="checkbox" id="reactions"></label>
    <label>${t('Reactions vs AI')}<input type="checkbox" id="drama"></label>
    <label>${t('Sound')}<input type="checkbox" id="effects-sound"></label>
    <p>${t('Cinema always plays full scenes.')}</p>
    <form method="dialog"><button class="primary">${t('Close')}</button></form>`;
  document.body.append(dialog);
  const motion=dialog.querySelector('select')!;
  const finales=dialog.querySelector<HTMLInputElement>('#finales')!;
  const reactions=dialog.querySelector<HTMLInputElement>('#reactions')!;
  const drama=dialog.querySelector<HTMLInputElement>('#drama')!;
  const sound=dialog.querySelector<HTMLInputElement>('#effects-sound')!;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function refresh(){
    motion.value=reduced.matches?'off':scene.motion;
    motion.disabled=reduced.matches;
    finales.disabled=!scene.fullScenes;
    finales.checked=!finales.disabled && scene.finales;
    reactions.disabled=scene.motionOff;
    reactions.checked=!reactions.disabled && scene.reactions;
    drama.disabled=scene.motionOff;
    drama.checked=!drama.disabled && scene.drama;
    sound.checked=audio.enabled;
    dialog.querySelector('p')!.textContent=(reduced.matches?t('System motion reduction is active.')+' ':'')+t('Cinema always plays full scenes.');
  }
  function save(){
    scene.invalidate();
    const {motion,finales,reactions}=scene;
    try{localStorage.setItem(key,JSON.stringify({motion,finales,reactions,drama:scene.drama,sound:audio.enabled}))}catch{}
    refresh();
  }
  reduced.addEventListener('change',refresh);
  motion.onchange=()=>{scene.motion=motion.value as keyof typeof modes;save()};
  finales.onchange=()=>{scene.finales=finales.checked;save()};
  reactions.onchange=()=>{scene.reactions=reactions.checked;save()};
  drama.onchange=()=>{scene.drama=drama.checked;save()};
  sound.onchange=()=>document.getElementById('sound')!.click();
  document.querySelectorAll<HTMLButtonElement>('.preferences').forEach(b=>b.onclick=()=>{
    refresh();dialog.showModal();
  });
  const skip=document.getElementById('skip-scene')!;
  skip.onclick=()=>scene.skip();
  window.addEventListener('keydown',e=>{
    if(e.code==='Space'&&!skip.hidden&&!dialog.open&&!e.repeat){
      e.preventDefault();scene.skip();
    }
  });
  return {save,dialog,skip};
}
