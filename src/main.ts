import {archive,decodeClip,chooseCapture,type Reel} from './game/highlights';
import {exposedQueen} from './game/reactions';
import {t,bindLanguage,resultText} from './i18n';
import '@fontsource-variable/inter';
import './styles.css';
import {bindAccount} from './account';
import {bindSnapshots} from './snapshot';
import {glyph,icon,logo,volumeIcon} from './icons';
import {invitedRoom,launchClip,launchMode,startTelegram} from './telegram';
import {settingsButton,bindSettings} from './Settings';
import { cinema } from './Cinema';
import { titles,type Exit } from './game/episodes';
import type {Action} from './game/Match';
import { Online,type RoomState } from './Online';
import { type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { GameController, type Difficulty } from './game/GameController';
import { ChessScene } from './scene/ChessScene';
import { ChessEngine } from './engine/ChessEngine';
import { GameAudio } from './audio/GameAudio';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error(t('Missing application root'));

app.innerHTML = `
  <main class="shell">
    <div class="scene" id="scene"></div>
    <button hidden id="skip-scene">${t('Skip')} ${icon('<path d="M5 5l10 7-10 7zM19 5v14"/>')}</button>
    <aside class="panel game-panel" aria-label="${t('Game panel')}">
      <header class="panel-heading">
        <h1>${logo}Funny Chess</h1>
        ${settingsButton}
        <button id="snapshot" class="tool" data-snapshot title="${t('Save screenshot as PNG')}" aria-label="${t('Save screenshot as PNG')}">${glyph('camera')}</button>
        <button id="theme" class="tool" aria-label="${t('Change lighting')}" title="${t('Change lighting')}">${glyph('moon')}</button>
        <button id="sound" class="tool" title="${t('Sound')}" aria-label="${t('Sound')}"></button>
      </header>
      <div class="game-summary">
        <div class="opponent">
          <div class="avatar" aria-hidden="true">${glyph('bot')}</div>
          <div><strong>${t('Oleksa')}</strong><span id="engine-level"></span></div>
        </div>
        <div class="status">
          <strong id="turn-status" role="status"></strong>
          <span id="last-status"></span>
        </div>
      </div>
      <div id="clock-pair" hidden>
        <div>${t('White')} <span id="clock-w"></span></div>
        <div>${t('Black')} <span id="clock-b"></span></div>
      </div>
      <section class="history" aria-label="${t('Move list')}">
        <div class="move-columns"><span>№</span><span>${t('White')}</span><span>${t('Black')}</span></div>
        <div class="moves" id="moves"></div>
      </section>
      <div class="captured" id="captured" aria-label="${t('Captured pieces')}"></div>
      <div id="match-controls" hidden>
        <button id="draw">${t('Draw')}</button><button id="resign">${glyph('flag')}${t('Resign')}</button>
        <button id="decline" hidden>${t('Decline')}</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>${glyph('link')}${t('Invite')}</button>
        <button id="undo" title="${t('Undo move')}">${glyph('undo')}${t('Undo')}</button>
        <button id="hint" title="${t('Show a possible move')}">${glyph('hint')}${t('Hint')}</button>
        <button id="camera" title="${t('Change view')}">${glyph('orbit')}${t('Camera')}</button>
      </div>
      <button id="menu-button">${glyph('back')}${t('Back to menu')}</button>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="${t('Sound')}" title="${t('Sound')}"></button>
          ${settingsButton}
        </header>
        <div id="account" hidden>
          <div class="player"><span id="portrait" hidden></span><strong id="nick">${t('Guest')}</strong>
            <button id="login">${t('Sign in with Telegram')}</button>
          </div>
          <small id="account-note" role="status"></small>
        </div>
        <div class="settings">
          <label>${icon('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')}${t('Language')}<select id="language"></select></label>
          <label>${icon('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}${t('Your color')}<select id="color"><option value="w">${t('White')}</option><option value="b">${t('Black')}</option><option value="random">${t('Random')}</option></select></label>
          <label>${icon('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}${t('Friend timer')}<select id="minutes"><option value="0">${t('Untimed')}</option><option value="3">3 ${t('min')}</option><option value="5">5 ${t('min')}</option><option value="10">10 ${t('min')}</option></select></label>
          <label>${icon('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}${t('AI level')}<select id="difficulty"><option value="student">${t('Beginner')}</option><option value="tactician">${t('Tactician')}</option><option value="master">${t('Master')}</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${icon('<path d="M6 4v16l13-8z" fill="currentColor"/>')}${t('New game')}</button>
          <button id="create-room">${icon('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}${t('Play with a friend')}</button>
          <button id="pair">${glyph('user')}${t('Two on one device')}</button>
          <button id="resume-pair" hidden>${t('Resume local game')}</button>
          <button id="cinema">${glyph('film')}${t('Cinema')}</button>
          <button id="continue" hidden>${t('Resume vs AI')}</button>
          <button id="resume-room" hidden>${t('Return to room')}</button>
          <button id="friend-back" hidden>${glyph('back')}${t('Back to menu')}</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <header class="menu-heading">${logo}<h2 id="lobby-title"></h2></header>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="${t('Room link')}">
          <button hidden class="primary" id="copy-invite">${glyph('copy')}${t('Copy link')}</button>
          <button hidden id="share-telegram">${glyph('send')}${t('Invite via Telegram')}</button>
          <button hidden class="primary" id="join-room">${t('Join game')}</button>
          <button id="leave-room">${glyph('back')}${t('Back to menu')}</button>
        </div>
      </section>
    </div>
    <div class="modal hidden" id="promotion" role="dialog" aria-modal="true" aria-labelledby="promotion-title">
      <section class="modal-card"><h2 id="promotion-title">${t('Promote pawn')}</h2>
        <div class="promotion-options">
          <button data-piece="q"><span aria-hidden="true">♛</span>${t('Queen')}</button>
          <button data-piece="r"><span aria-hidden="true">♜</span>${t('Rook')}</button>
          <button data-piece="b"><span aria-hidden="true">♝</span>${t('Bishop')}</button>
          <button data-piece="n"><span aria-hidden="true">♞</span>${t('Knight')}</button>
        </div>
      </section>
    </div>
    <dialog class="modal-card" id="resign-dialog" aria-labelledby="resign-title">
      <h2 id="resign-title">${t('Resign?')}</h2>
      <p>${t('Your opponent will win this game.')}</p>
      <form method="dialog"><button value="cancel" autofocus>${t('Cancel')}</button><button class="primary" value="resign">${t('Resign')}</button></form>
    </dialog>
    <div class="modal hidden" id="result" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <section class="modal-card">
        <h2 id="result-title"></h2><p id="result-reason"></p>
        <div class="menu-buttons">
          <button class="primary" id="rematch">${t('Rematch')}</button>
          <button hidden id="highlights">${glyph('film')}${t('Watch highlights')}</button>
          <button id="save-png" data-snapshot>${glyph('camera')}${t('Save screenshot as PNG')}</button>
          <button id="save-pgn">${glyph('download')}${t('Save moves as PGN')}</button>
          <button id="result-menu">${glyph('back')}${t('Back to menu')}</button>
        </div>
      </section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;

const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id) as T | null;
  if (!element) throw new Error(`${t('Missing element')} #${id}`);
  return element;
};

const game = new GameController();
const engine = new ChessEngine();
const audio = new GameAudio();
const scene = new ChessScene(byId('scene'),audio);
const prefs=bindSettings(scene,audio);
window.addEventListener('pointerdown',()=>audio.unlock(),true);
window.addEventListener('keydown',()=>audio.unlock(),true);
let selected: Square | null = null;
let busy = false;
let pending=false;
let round=0;
let cameraMode = 0;
let lastMove: [Square, Square] | null = null;

const menu = byId('menu');
scene.covered=()=>!menu.classList.contains('hidden');
const promotion = byId('promotion');
const resultModal = byId('result');
const status = byId('turn-status');
const lastStatus = byId('last-status');
const announcer = byId('announcer');

let toastTimer:number|undefined;
function showToast(message: string): void {
  clearTimeout(toastTimer);
  const toast = byId('toast'); toast.textContent = message; toast.classList.remove('hidden');
  toastTimer=window.setTimeout(() => toast.classList.add('hidden'), 2200);
}

function difficultyName(value: Difficulty): string {
  return ({ student: t('Beginner'), tactician: t('Tactician'), master: t('Master') })[value];
}

function paintClocks(){
  const s=room.state;
  if(!s?.minutes)return;
  for(const color of ['w','b'] as const){
    const t=Math.ceil(room.left(color)/1000);
    const el=byId('clock-'+color);
    el.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
    el.classList.toggle('running',s.start!==null && (s.moves.length%2?'b':'w')===color);
    el.classList.toggle('low',t<=20);
  }
}

const moments=byId<HTMLButtonElement>('highlights');
let finished:Reel|undefined;
function showResult(){
  if(!finished){
    finished=archive(game.chess.history({verbose:true}),game.notes,game.playerColor,game.theme);
    moments.hidden=!finished.clips.length;
  }
  if(!scene.cinema)resultModal.classList.remove('hidden');
}
moments.onclick=()=>{
  if(!finished?.clips.length||scene.cinema)return;
  resultModal.classList.add('hidden');
  openHighlights(finished,()=>{
    resultModal.classList.remove('hidden');
    moments.focus();
  });
};

function renderMatch(){
  const s=room.state;
  if(!s)return;
  byId('clock-pair').hidden=!s.minutes;
  paintClocks();
  byId('match-controls').hidden=!s.ready || !!s.end;
  const incoming=!!s.offered && s.offered!==s.color;
  const draw=byId<HTMLButtonElement>('draw');
  draw.textContent=incoming?t('Accept draw'):s.offered?t('Draw offered'):t('Draw');
  draw.disabled=s.offered===s.color || !room.online || pending || busy;
  byId('decline').hidden=!incoming;
  byId('resign').hidden=incoming;
  for(const id of ['resign','decline'])byId<HTMLButtonElement>(id).disabled=!room.online||pending||busy;
  const again=byId<HTMLButtonElement>('rematch');
  again.textContent=s.rematch===s.color?t('Waiting for friend…'):s.rematch?t('Accept rematch'):t('Offer rematch');
  again.disabled=!room.online || s.rematch===s.color || pending || busy;
  document.querySelector('.opponent strong')!.textContent=!room.online?t('Connection lost'):s.connected?t('Friend online'):t('Friend offline');
  // Don't start an export if our rematch offer could be accepted mid-clip.
  moments.disabled=pending||s.rematch===s.color;
  if(s.end && !game.result()){
    const title=s.end.winner===null?t('Draw'):s.end.winner===s.color?t('Victory'):t('Defeat');
    byId('result-title').textContent=title;
    byId('result-reason').textContent=resultText(s.end.reason);
    showResult();
    status.textContent=title;
  }
}

function outcomeTitle(title:string){
  return game.localPair && game.chess.isCheckmate()
    ? game.chess.turn()==='w'?t('Black wins'):t('White wins')
    : resultText(title);
}

function renderUi(): void {
  const history = game.chess.history({ verbose: true }) as Move[];
  const moves = byId('moves'); moves.innerHTML = '';
  for (let i = 0; i < history.length; i += 2) {
    const number = document.createElement('span'); number.textContent = `${i / 2 + 1}.`;
    const white = document.createElement('span'); white.textContent = history[i]?.san ?? '';
    const black = document.createElement('span'); black.textContent = history[i + 1]?.san ?? '';
    if(i+2>=history.length)(history[i+1]?black:white).className='latest';
    moves.append(number, white, black);
  }
  const capturedGlyph: Record<string, string> = { p:'♟', n:'♞', b:'♝', r:'♜', q:'♛' };
  byId('captured').textContent = history.filter((m) => m.captured).map((m) => capturedGlyph[m.captured ?? ''] ?? '').join(' ');
  if(room.active){
    byId('engine-level').textContent=game.playerColor==='w'?t('You play White'):t('You play Black');
  }else if(game.localPair){
    byId('engine-level').textContent='';
  }else byId('engine-level').textContent = `${difficultyName(game.difficulty)} • ${engine.mode === 'stockfish' ? 'Stockfish' : t('backup AI')}`;
  byId('theme').innerHTML=glyph(game.theme==='blue'?'sun':'moon');
  byId('theme').title=game.theme==='blue'?t('Evening sky'):t('Blue hour');
  status.dataset.color=game.chess.turn();
  const outcome = game.result();
  if (outcome) status.textContent = `${outcomeTitle(outcome.title)} — ${resultText(outcome.reason)}`;
  else if(game.localPair)status.textContent=(game.chess.turn()==='w'?t('White to move'):t('Black to move'))+(game.chess.inCheck()?' · '+t('Check.'):'');
  else if(room.active && !room.online) status.textContent=t('Reconnecting…');
  else if(room.active && pending) status.textContent=t('Confirming move…');
  else if(room.active && (busy||!game.isHumanTurn())) status.textContent=busy?t('Moving…'):t('Friend’s turn');
  else if (busy || !game.isHumanTurn()) status.textContent = t('Oleksa is thinking…');
  else status.textContent = game.chess.inCheck() ? t('Your turn — check!') : t('Your turn');
  lastStatus.textContent = history.length ? `${t('Last move:')} ${history.at(-1)?.san ?? ''}` : t('Starting position');
  if(room.active)renderMatch();
  requestAnimationFrame(()=>moves.scrollTo({top:moves.scrollHeight,left:moves.scrollWidth}));
}

async function screening(action:()=>Promise<void>,skippable=false){
  prefs.skip.hidden=!skippable;
  const controls=['camera','undo','hint','menu-button'].map(id=>byId<HTMLButtonElement>(id));
  controls.forEach(button=>button.disabled=true);
  try { await action(); }
  finally { prefs.skip.hidden=true; controls.forEach(button=>button.disabled=false); }
}

async function present(move:Move,exitKind?:Exit){
  if(!room.active){
    if(move.captured)exitKind=chooseCapture(game.notes,game.chess.history().length,move);
    game.save();
  }
  await screening(async()=>{
    if(move.captured && exitKind){
      const exit=await scene.animateCapture(move.from,move.to,move.color,move.isEnPassant(),exitKind);
      if(exit) showToast(titles[exit]);
    } else await scene.animateMove(move.from,move.to);
    scene.sync(game.chess);
    lastMove=[move.from,move.to];
    scene.setHighlights(null,[],lastMove);
  },!!move.captured && scene.fullScenes);
}

async function finishIfNeeded(): Promise<boolean> {
  const outcome = game.result(); if (!outcome) return false;
  game.phase = 'finished'; if(!room.active)game.save();
  prefs.dialog.close();
  if (game.chess.isCheckmate() && scene.fullScenes && scene.finales) {
    const winner=game.chess.turn()==='b'?'w':'b';
    showToast(winner==='w'?t('The chess court is in session!'):t('Did someone call an air taxi for the throne?'));
    await screening(()=>scene.playVictory(winner),true);
  }
  byId('result-title').textContent = outcomeTitle(outcome.title); byId('result-reason').textContent = `${resultText(outcome.reason)}. ${t('Moves:')} ${Math.ceil(game.chess.history().length / 2)}.`;
  showResult(); audio.play(game.chess.isCheckmate() ? 'check' : 'move'); renderUi();
  return true;
}

async function applyMove(from: Square, to: Square, piece?: PieceSymbol): Promise<void> {
  if (busy || pending) return;
  if(room.active){
    selected=null;scene.setHighlights(null,[],lastMove);
    if(!game.legalMoves(from).some(m=>m.to===to && m.promotion===piece)){
      showToast(t('Illegal move'));return;
    }
    pending=room.send(from+to+(piece??''));
    if(!pending)showToast(t('Waiting for connection'));
    renderUi();return;
  }
  const move = game.move(from, to, piece); if (!move) { showToast(t('Illegal move')); return; }
  busy = true; game.phase = 'animating'; selected = null; scene.setHighlights(null, []);
  await present(move);
  if(!game.localPair && scene.fullScenes && scene.drama){
    const queen=exposedQueen(game.chess,move);
    if(queen){
      const ply=game.chess.history().length;
      game.notes[ply]={...game.notes[ply],queen};
      game.save();
      renderUi();
      status.textContent=t('Queen • Seriously?');
      await screening(()=>scene.disbelief(queen),true);
    }
  }
  audio.play(move.captured ? 'capture' : game.chess.inCheck() ? 'check' : 'move'); game.save(); busy = false; renderUi();
  announcer.textContent = `${move.san}. ${game.chess.inCheck() ? t('Check.') : ''}`;
  if (!(await finishIfNeeded())) await maybeEngineMove();
}

async function maybeEngineMove(): Promise<void> {
  if (game.isHumanTurn() || game.result()) { game.phase = 'human'; renderUi(); return; }
  busy = true; game.phase = 'engine'; renderUi();
  const uci = await engine.choose(game.chess.fen(), game.difficulty);
  if (!uci || game.isHumanTurn()) { busy = false; renderUi(); return; }
  const move = game.moveUci(uci);
  if (!move) { busy = false; showToast(t('The engine returned an illegal move')); return; }
  game.phase = 'animating';
  await present(move);
  if(!game.result())scene.noticeThreats(game.chess);
  audio.play(move.captured ? 'capture' : game.chess.inCheck() ? 'check' : 'move'); game.save(); busy = false; game.phase = 'human'; renderUi(); await finishIfNeeded();
}

const openHighlights=cinema(scene,audio,()=>{
  scene.setTheme(game.theme);
  scene.setPlayerColor(game.playerColor);
  scene.sync(game.chess);
  scene.setHighlights(null,[],lastMove);
});
scene.onSelect((square) => {
  if(scene.cinema || room.state?.end || pending || (room.active && (!room.online||!room.state?.ready)))return;
  if (busy || game.phase === 'finished' || !game.isHumanTurn() || !menu.classList.contains('hidden')) return;
  const piece = game.chess.get(square);
  if (!selected) {
    if (piece?.color !== game.chess.turn()) return;
    selected = square; const legal = game.legalMoves(square).map((m) => m.to); scene.setHighlights(selected, legal, lastMove);
    announcer.textContent = `${t('Selected square')} ${square}`; return;
  }
  if (piece?.color === game.chess.turn()) { selected = square; scene.setHighlights(selected, game.legalMoves(square).map((m) => m.to), lastMove); return; }
  const from = selected;
  if(!game.legalMoves(from).some(m=>m.to===square)){showToast(t('Choose a highlighted square'));return;}
  selected = null;
  if (game.needsPromotion(from, square)) {
    game.phase = 'promotion'; promotion.classList.remove('hidden');
    promotion.querySelector<HTMLButtonElement>('button')?.focus();
    promotion.querySelectorAll<HTMLButtonElement>('[data-piece]').forEach((button) => {
      button.onclick = () => { promotion.classList.add('hidden'); void applyMove(from, square, button.dataset.piece as PieceSymbol); };
    });
  } else void applyMove(from, square);
});

function localControls(){
  finished=undefined;
  cameraMode=0;
  document.querySelector('.actions')!.classList.toggle('online-actions',game.localPair);
  byId('hint').hidden=game.localPair;
  document.querySelector('.opponent strong')!.textContent=game.localPair?t('Two on one device'):t('Oleksa');
  document.querySelector('.avatar')!.innerHTML=glyph(game.localPair?'user':'bot');
}

function start(color: Color, difficulty: Difficulty, pair=false): void {
  engine.abort(); game.newGame(color, difficulty,pair); localControls(); lastMove = null; selected = null; busy = false;
  scene.setPlayerColor(color); scene.setTheme(game.theme); scene.sync(game.chess); scene.setHighlights(null, [], null);
  menu.classList.add('hidden'); resultModal.classList.add('hidden'); renderUi(); void maybeEngineMove();
}

byId('new-game').addEventListener('click', () => {
  const selectedColor = byId<HTMLSelectElement>('color').value;
  const color: Color = selectedColor === 'random' ? (Math.random() < .5 ? 'w' : 'b') : selectedColor as Color;
  start(color, byId<HTMLSelectElement>('difficulty').value as Difficulty);
});
const continueButton = byId<HTMLButtonElement>('continue'); continueButton.hidden = !GameController.hasSave();
byId('pair').onclick=()=>start('w','student',true);
const resumePair=byId('resume-pair');
resumePair.hidden=!GameController.hasSave(true);
resumePair.onclick=()=>resumeLocal(true);
continueButton.onclick=()=>resumeLocal(false);
function resumeLocal(pair:boolean){
  if (!game.load(pair)) { showToast(t('Saved game is corrupted')); return; }
  localControls();
  selected=null;
  const last=game.chess.history({verbose:true}).at(-1);
  lastMove=last?[last.from,last.to]:null;
  scene.setHighlights(null,[],lastMove);
  scene.setPlayerColor(game.playerColor); scene.setTheme(game.theme); scene.sync(game.chess); menu.classList.add('hidden'); renderUi();
  void (async () => { if (!(await finishIfNeeded())) await maybeEngineMove(); })();
}
byId('undo').addEventListener('click', () => {
  engine.abort(); busy = false; const count = game.undoDecision();
  if (!count) { showToast(t('No moves to undo')); return; }
  selected = null; lastMove = null; scene.sync(game.chess); scene.setHighlights(null, [], null); renderUi();
});
byId('hint').addEventListener('click', async () => {
  if (busy || room.active || game.localPair || game.phase!=='human' || !game.isHumanTurn()) return;
  busy=true;
  status.textContent=t('Analyzing…');
  try {
    await screening(async()=>{
      const uci=await engine.choose(game.chess.fen(),'master');
      const move=game.legalMoves().find(m=>m.lan===uci);
      if(!move || engine.mode!=='stockfish'){showToast(t('Hint unavailable'));return}
      selected=move.from;
      scene.setHighlights(move.from,[move.to],lastMove);
      showToast(t('Try')+' '+move.from+'–'+move.to+(move.promotion?'='+move.promotion.toUpperCase():''));
    });
  } finally {busy=false;renderUi()}
});
byId('camera').addEventListener('click', () => { cameraMode = (cameraMode + 1) % 3; if (cameraMode === 1) scene.topCamera(); else if (cameraMode === 2) scene.flipCamera(); else scene.resetCamera(); });
const menuSound=byId('menu-sound');
function syncSound(){
  menuSound.innerHTML=volumeIcon(audio.enabled);
  menuSound.setAttribute('aria-pressed',String(audio.enabled));
  byId('sound').innerHTML=volumeIcon(audio.enabled);
  byId('sound').setAttribute('aria-pressed',String(audio.enabled));
}
syncSound();
menuSound.onclick=()=>byId('sound').click();
byId('sound').addEventListener('click', () => {
  audio.toggle(); syncSound(); prefs.save();
  if(menu.classList.contains('hidden'))showToast(audio.enabled?t('Sound on'):t('Sound off'));
});
byId('theme').addEventListener('click', () => { game.theme = game.theme === 'sunset' ? 'blue' : 'sunset'; scene.setTheme(game.theme); if(!room.active && menu.classList.contains('hidden'))game.save(); renderUi(); });
byId('menu-button').addEventListener('click', () => { if(room.active)return room.leave(); engine.abort(); busy = false; menu.classList.remove('hidden'); continueButton.hidden = !GameController.hasSave(); resumePair.hidden=!GameController.hasSave(true); });
function requestAction(action:Action){
  if(busy||pending||!room.online)return;
  pending=room.send(undefined,action);
  renderUi();
}
byId('draw').onclick=()=>requestAction(room.state?.offered?'accept':'draw');
byId('decline').onclick=()=>requestAction('decline');
const resignDialog=byId<HTMLDialogElement>('resign-dialog');
byId('resign').onclick=()=>{
  resignDialog.returnValue='cancel';
  resignDialog.showModal();
};
resignDialog.onclose=()=>{
  if(resignDialog.returnValue==='resign' && !room.state?.end)requestAction('resign');
};
byId('rematch').onclick=()=>room.active?requestAction('rematch'):start(game.playerColor,game.difficulty,game.localPair);
byId('save-pgn').addEventListener('click', () => {
  const end=room.state?.end;
  if(!end && game.chess.isGameOver())game.chess.setHeader('Result',game.chess.isCheckmate()?(game.chess.turn()==='w'?'0-1':'1-0'):'1/2-1/2');
  if(end)game.chess.setHeader('Result',end.winner===null?'1/2-1/2':end.winner==='w'?'1-0':'0-1');
  const blob = new Blob([game.chess.pgn()], { type: 'application/x-chess-pgn' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'funny-chess.pgn'; link.click(); URL.revokeObjectURL(link.href);
});
byId('result-menu').addEventListener('click', () => { if(room.active)return room.leave(); resultModal.classList.add('hidden'); menu.classList.remove('hidden'); continueButton.hidden=!GameController.hasSave(); resumePair.hidden=!GameController.hasSave(true); });
window.addEventListener('beforeunload', () => engine.dispose());

if (new URLSearchParams(location.search).has('testMode')) {
  (window as Window & { __quietPeakTest?: { capture: (kind: 'pterodactyl' | 'police') => Promise<void>; victory: (winner?:Color) => Promise<void> } }).__quietPeakTest = {
    capture: async (kind) => {
      menu.classList.add('hidden'); game.chess.load('7k/8/8/4q3/4R3/8/8/7K w - - 0 1'); scene.sync(game.chess);
      try { await scene.animateCapture('e4','e5','w',false,kind); } finally { scene.sync(game.chess); }
    },
    victory: async (winner='w') => { menu.classList.add('hidden'); await scene.playVictory(winner); },
  };
}

async function receive(state:RoomState){
  const first=round!==state.round;
  if(first){
    game.localPair=false;
    round=state.round;
    finished=undefined;
    game.notes={};
    lastMove=null;
    resultModal.classList.add('hidden');
    document.querySelector('.shell')!.classList.add('multiplayer');
    engine.abort();
    game.chess.reset();
    game.playerColor=state.color;
    scene.setPlayerColor(state.color);
    scene.sync(game.chess);
    for(const id of ['undo','hint'])byId(id).hidden=true;
    byId('room-link').hidden=false;
    document.querySelector('.avatar')!.innerHTML=glyph('user');
    document.querySelector('.actions')!.classList.add('online-actions');
  }
  pending=false;
  const count=game.chess.history().length;
  if(state.end){
    prefs.dialog.close();
    resignDialog.close('cancel');
    promotion.classList.add('hidden');
    game.phase='finished';
    selected=null;if(!scene.cinema)scene.setHighlights(null,[],lastMove);
  }
  if(!first && state.moves.length===count){renderUi();return;}
  selected=null;
  promotion.classList.add('hidden');
  busy=true;
  try{
    for(const [i,entry] of state.moves.slice(count).entries()){
      if(entry.exit)game.notes[count+i+1]={exit:entry.exit};
      const move=game.moveUci(entry.uci);
      if(!move)throw Error('Invalid room history');
      lastMove=[move.from,move.to];
      if(!first && state.moves.length===count+1){
        scene.setHighlights(null,[]);
        await present(move,entry.exit);
        if(state.minutes && !state.end && game.isHumanTurn() && state.start!==null && state.start>state.now){
          room.send(undefined,'viewed');
        }
        audio.play(move.captured?'capture':game.chess.inCheck()?'check':'move');
      }
    }
    scene.sync(game.chess);
    scene.setHighlights(null,[],lastMove);
    game.phase=state.end?'finished':'human';
    await finishIfNeeded();
  }finally{busy=false;renderUi();}
}

bindSnapshots(scene,showToast);
const room=new Online(receive,renderUi,showToast,()=>scene.skip());
window.setInterval(paintClocks,250);
scene.sync(game.chess); renderUi();
startTelegram();
bindLanguage();
bindAccount();
const episodeLink=new URLSearchParams(location.search).has('episode');
const sharedClip=decodeClip(new URLSearchParams(location.hash.slice(1)).get('clip')??launchClip??'');
if(!room.active && !invitedRoom && sharedClip)openHighlights(sharedClip);
else if(!room.active && !invitedRoom && (episodeLink || launchMode==='cinema' || launchMode==='friend')){
  const url=new URL(location.href);
  url.searchParams.delete('mode');
  url.searchParams.delete('episode');
  history.replaceState(history.state,'',url);
  if(episodeLink||launchMode==='cinema')byId('cinema').click();
  else {
    const back=byId('friend-back');
    const create=byId('create-room');
    const title=menu.querySelector('h2')!;
    const normal=[byId('difficulty').closest('label')!,byId('new-game'),byId('cinema'),byId('pair'),resumePair,
      continueButton,byId('resume-room')].filter(el=>!el.hidden);
    normal.forEach(el=>el.hidden=true);
    title.textContent=t('Play with a friend');
    create.classList.add('primary');
    create.lastChild!.textContent=t('Create room');
    back.hidden=false;
    back.onclick=()=>{
      normal.forEach(el=>el.hidden=false);
      title.textContent='Funny Chess';
      create.classList.remove('primary');
      create.lastChild!.textContent=t('Play with a friend');
      back.hidden=true;
      create.focus();
    };
  }
}
if(!room.active && !invitedRoom)void engine.init().then(renderUi);
