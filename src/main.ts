import '@fontsource-variable/inter';
import './styles.css';
import {invitedRoom,startTelegram} from './telegram';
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
if (!app) throw new Error('Відсутній кореневий елемент застосунку');

const icon=(shape:string)=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
const volumeIcon=(on:boolean)=>icon('<path d="M3 9h4l5-4v14l-5-4H3z"/>'+(on?
  '<path d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>':'<path d="m16 10 5 5m0-5-5 5"/>'));

app.innerHTML = `
  <main class="shell">
    <div class="scene" id="scene"></div>
    <header class="brand"><h1>Funny Chess</h1></header>
    <aside class="panel" aria-label="Панель партії">
      <div class="opponent"><div class="avatar" aria-hidden="true">♞</div><div><strong>Олекса</strong><span class="muted" id="engine-level">локальний суперник</span></div></div>
      <div class="status"><strong id="turn-status">Оберіть нову партію</strong><span id="last-status">Дошка готова</span></div>
      <div id="clock-pair" hidden><span id="clock-w"></span><span id="clock-b"></span></div>
      <div class="captured" id="captured" aria-label="Взяті фігури"></div>
      <section class="history"><h2>Запис партії</h2><div class="moves" id="moves"></div></section>
      <div id="match-controls" hidden>
        <button id="draw">Нічия</button><button id="resign">Здатися</button>
        <button id="decline" hidden>Відхилити</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>↗<br>Запросити</button>
        <button id="undo" title="Скасувати останнє рішення">↶<br>Назад</button>
        <button id="hint" title="Показати легальний хід">◇<br>Підказка</button>
        <button id="camera" title="Вигляд згори">⌖<br>Камера</button>
        <button id="sound" title="Увімкнути або вимкнути звук">♪<br>Звук</button>
      </div>
      <div class="footer-actions mobile-row"><button id="theme">Синя година</button><button id="menu-button">До меню</button></div>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="Звук" title="Звук"></button>
        </header>
        <div class="settings">
          <label>${icon('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}Ваш колір<select id="color"><option value="w">Білі</option><option value="b">Чорні</option><option value="random">Випадково</option></select></label>
          <label>${icon('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}Час із другом<select id="minutes"><option value="0">Без годинника</option><option value="3">3 хв</option><option value="5">5 хв</option><option value="10">10 хв</option></select></label>
          <label>${icon('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}Рівень ШІ<select id="difficulty"><option value="student">Учень</option><option value="tactician">Тактик</option><option value="master">Майстер</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${icon('<path d="M6 4v16l13-8z" fill="currentColor"/>')}Нова партія</button>
          <button id="create-room">${icon('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}Грати з другом</button>
          <button id="cinema">${icon('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4"/>')}Кінотеатр</button>
          <button id="continue" hidden>Продовжити партію з ШІ</button>
          <button id="resume-room" hidden>Повернутися в кімнату</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <h2 id="lobby-title"></h2>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="Посилання на кімнату">
          <button hidden class="primary" id="copy-invite">Скопіювати посилання</button>
          <button hidden id="share-telegram">Запросити в Telegram</button>
          <button hidden class="primary" id="join-room">Приєднатися до гри</button>
          <button id="leave-room">До меню</button>
        </div>
      </section>
    </div>
    <div class="modal hidden" id="promotion" role="dialog" aria-modal="true" aria-labelledby="promotion-title">
      <section class="modal-card"><h2 id="promotion-title">Оберіть перетворення</h2><div class="promotion-options">
        <button data-piece="q" aria-label="Ферзь">♛</button><button data-piece="r" aria-label="Тура">♜</button><button data-piece="b" aria-label="Слон">♝</button><button data-piece="n" aria-label="Кінь">♞</button>
      </div></section>
    </div>
    <div class="modal hidden" id="result" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <section class="modal-card"><h2 id="result-title"></h2><p id="result-reason"></p><div class="menu-buttons"><button class="primary" id="rematch">Реванш</button><button id="save-pgn">Зберегти PGN</button><button id="result-menu">До меню</button></div></section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;

const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id) as T | null;
  if (!element) throw new Error(`Відсутній елемент #${id}`);
  return element;
};

const game = new GameController();
const engine = new ChessEngine();
const audio = new GameAudio();
const scene = new ChessScene(byId('scene'),audio);
window.addEventListener('pointerdown',()=>audio.unlock(),true);
window.addEventListener('keydown',()=>audio.unlock(),true);
let selected: Square | null = null;
let busy = false;
let pending=false;
let round=0;
let cameraMode = 0;
let lastMove: [Square, Square] | null = null;

const menu = byId('menu');
const promotion = byId('promotion');
const resultModal = byId('result');
const status = byId('turn-status');
const lastStatus = byId('last-status');
const announcer = byId('announcer');

function showToast(message: string): void {
  const toast = byId('toast'); toast.textContent = message; toast.classList.remove('hidden');
  window.setTimeout(() => toast.classList.add('hidden'), 2200);
}

function difficultyName(value: Difficulty): string {
  return ({ student: 'Учень', tactician: 'Тактик', master: 'Майстер' })[value];
}

function paintClocks(){
  const s=room.state;
  if(!s?.minutes)return;
  for(const color of ['w','b'] as const){
    const t=Math.ceil(room.left(color)/1000);
    const el=byId('clock-'+color);
    el.textContent=(color==='w'?'♔ ':'♚ ')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
    el.classList.toggle('running',s.start!==null && (s.moves.length%2?'b':'w')===color);
    el.classList.toggle('low',t<=20);
  }
}

function renderMatch(){
  const s=room.state;
  if(!s)return;
  byId('clock-pair').hidden=!s.minutes;
  paintClocks();
  byId('match-controls').hidden=!s.ready || !!s.end;
  const incoming=!!s.offered && s.offered!==s.color;
  const draw=byId<HTMLButtonElement>('draw');
  draw.textContent=incoming?'Прийняти нічию':s.offered?'Нічию запропоновано':'Нічия';
  draw.disabled=s.offered===s.color || !room.online || pending || busy;
  byId('decline').hidden=!incoming;
  byId('resign').hidden=incoming;
  for(const id of ['resign','decline'])byId<HTMLButtonElement>(id).disabled=!room.online||pending||busy;
  const again=byId<HTMLButtonElement>('rematch');
  again.textContent=s.rematch===s.color?'Чекаємо на друга…':s.rematch?'Прийняти реванш':'Запропонувати реванш';
  again.disabled=!room.online || s.rematch===s.color || pending || busy;
  document.querySelector('.opponent strong')!.textContent=!room.online?'Зв’язок втрачено':s.connected?'Друг у грі':'Друг не в мережі';
  if(s.end && !game.result()){
    const title=s.end.winner===null?'Нічия':s.end.winner===s.color?'Перемога':'Поразка';
    byId('result-title').textContent=title;
    byId('result-reason').textContent=s.end.reason;
    resultModal.classList.remove('hidden');
    status.textContent=title;
  }
}

function renderUi(): void {
  const history = game.chess.history({ verbose: true }) as Move[];
  const moves = byId('moves'); moves.innerHTML = '';
  for (let i = 0; i < history.length; i += 2) {
    const number = document.createElement('span'); number.textContent = `${i / 2 + 1}.`;
    const white = document.createElement('span'); white.textContent = history[i]?.san ?? '';
    const black = document.createElement('span'); black.textContent = history[i + 1]?.san ?? '';
    moves.append(number, white, black);
  }
  const capturedGlyph: Record<string, string> = { p:'♟', n:'♞', b:'♝', r:'♜', q:'♛' };
  byId('captured').textContent = history.filter((m) => m.captured).map((m) => capturedGlyph[m.captured ?? ''] ?? '').join(' ');
  if(room.active){
    byId('engine-level').textContent=game.playerColor==='w'?'Ви граєте білими':'Ви граєте чорними';
  }else byId('engine-level').textContent = `${difficultyName(game.difficulty)} • ${engine.mode === 'stockfish' ? 'Stockfish' : 'резервний ШІ'}`;
  const outcome = game.result();
  if (outcome) status.textContent = `${outcome.title} — ${outcome.reason}`;
  else if(room.active && !room.online) status.textContent='Відновлюємо зв’язок…';
  else if(room.active && pending) status.textContent='Підтверджуємо хід…';
  else if(room.active && (busy||!game.isHumanTurn())) status.textContent=busy?'Хід…':'Хід друга';
  else if (busy || !game.isHumanTurn()) status.textContent = 'Олекса обмірковує хід…';
  else status.textContent = game.chess.inCheck() ? 'Ваш хід — шах!' : 'Ваш хід';
  lastStatus.textContent = history.length ? `Останній хід: ${history.at(-1)?.san ?? ''}` : 'Початкова позиція';
  if(room.active)renderMatch();
  moves.parentElement?.scrollTo({ top: moves.parentElement.scrollHeight });
}

async function screening(action:()=>Promise<void>){
  const controls=['camera','undo','hint','menu-button'].map(id=>byId<HTMLButtonElement>(id));
  controls.forEach(button=>button.disabled=true);
  try { await action(); }
  finally { controls.forEach(button=>button.disabled=false); }
}

async function present(move:Move,exitKind?:Exit){
  if(!room.active)game.save();
  await screening(async()=>{
    if(move.captured){
      const exit=await scene.animateCapture(move.from,move.to,move.color,move.isEnPassant(),exitKind);
      if(exit) showToast(titles[exit]);
    } else await scene.animateMove(move.from,move.to);
    scene.sync(game.chess);
    lastMove=[move.from,move.to];
    scene.setHighlights(null,[],lastMove);
  });
}

async function finishIfNeeded(): Promise<boolean> {
  const outcome = game.result(); if (!outcome) return false;
  game.phase = 'finished'; if(!room.active)game.save();
  if (game.chess.isCheckmate()) {
    const winner=game.chess.turn()==='b'?'w':'b';
    showToast(winner==='w'?'Великий шаховий суд розпочато!':'Трон замовляв авіатаксі?');
    await screening(()=>scene.playVictory(winner));
  }
  byId('result-title').textContent = outcome.title; byId('result-reason').textContent = `${outcome.reason}. Ходів: ${Math.ceil(game.chess.history().length / 2)}.`;
  resultModal.classList.remove('hidden'); audio.play(outcome.reason === 'Мат' ? 'check' : 'move'); renderUi();
  return true;
}

async function applyMove(from: Square, to: Square, piece?: PieceSymbol): Promise<void> {
  if (busy || pending) return;
  if(room.active){
    selected=null;scene.setHighlights(null,[],lastMove);
    if(!game.legalMoves(from).some(m=>m.to===to && m.promotion===piece)){
      showToast('Цей хід неможливий');return;
    }
    pending=room.send(from+to+(piece??''));
    if(!pending)showToast('Очікуємо на з’єднання');
    renderUi();return;
  }
  const move = game.move(from, to, piece); if (!move) { showToast('Цей хід неможливий'); return; }
  busy = true; game.phase = 'animating'; selected = null; scene.setHighlights(null, []);
  await present(move);
  audio.play(move.captured ? 'capture' : game.chess.inCheck() ? 'check' : 'move'); game.save(); busy = false; renderUi();
  announcer.textContent = `${move.san}. ${game.chess.inCheck() ? 'Шах.' : ''}`;
  if (!(await finishIfNeeded())) await maybeEngineMove();
}

async function maybeEngineMove(): Promise<void> {
  if (game.isHumanTurn() || game.result()) { game.phase = 'human'; renderUi(); return; }
  busy = true; game.phase = 'engine'; renderUi();
  const uci = await engine.choose(game.chess.fen(), game.difficulty);
  if (!uci || game.isHumanTurn()) { busy = false; renderUi(); return; }
  const move = game.moveUci(uci);
  if (!move) { busy = false; showToast('Рушій повернув некоректний хід'); return; }
  game.phase = 'animating';
  await present(move);
  audio.play(move.captured ? 'capture' : game.chess.inCheck() ? 'check' : 'move'); game.save(); busy = false; game.phase = 'human'; renderUi(); await finishIfNeeded();
}

cinema(scene,audio,()=>{
  scene.setPlayerColor(game.playerColor);
  scene.sync(game.chess);
  scene.setHighlights(null,[],lastMove);
});
scene.onSelect((square) => {
  if(scene.cinema || room.state?.end || pending || (room.active && (!room.online||!room.state?.ready)))return;
  if (busy || game.phase === 'finished' || !game.isHumanTurn() || !menu.classList.contains('hidden')) return;
  const piece = game.chess.get(square);
  if (!selected) {
    if (piece?.color !== game.playerColor) return;
    selected = square; const legal = game.legalMoves(square).map((m) => m.to); scene.setHighlights(selected, legal, lastMove);
    announcer.textContent = `Обрано поле ${square}`; return;
  }
  if (piece?.color === game.playerColor) { selected = square; scene.setHighlights(selected, game.legalMoves(square).map((m) => m.to), lastMove); return; }
  const from = selected;
  if(!game.legalMoves(from).some(m=>m.to===square)){showToast('Оберіть позначене поле');return;}
  selected = null;
  if (game.needsPromotion(from, square)) {
    game.phase = 'promotion'; promotion.classList.remove('hidden');
    promotion.querySelector<HTMLButtonElement>('button')?.focus();
    promotion.querySelectorAll<HTMLButtonElement>('[data-piece]').forEach((button) => {
      button.onclick = () => { promotion.classList.add('hidden'); void applyMove(from, square, button.dataset.piece as PieceSymbol); };
    });
  } else void applyMove(from, square);
});

function start(color: Color, difficulty: Difficulty): void {
  engine.abort(); game.newGame(color, difficulty); lastMove = null; selected = null; busy = false;
  scene.setPlayerColor(color); scene.setTheme(game.theme); scene.sync(game.chess); scene.setHighlights(null, [], null);
  menu.classList.add('hidden'); resultModal.classList.add('hidden'); renderUi(); void maybeEngineMove();
}

byId('new-game').addEventListener('click', () => {
  const selectedColor = byId<HTMLSelectElement>('color').value;
  const color: Color = selectedColor === 'random' ? (Math.random() < .5 ? 'w' : 'b') : selectedColor as Color;
  start(color, byId<HTMLSelectElement>('difficulty').value as Difficulty);
});
const continueButton = byId<HTMLButtonElement>('continue'); continueButton.hidden = !GameController.hasSave();
continueButton.addEventListener('click', () => {
  if (!game.load()) { showToast('Збереження пошкоджене'); return; }
  scene.setPlayerColor(game.playerColor); scene.setTheme(game.theme); scene.sync(game.chess); menu.classList.add('hidden'); renderUi();
  void (async () => { if (!(await finishIfNeeded())) await maybeEngineMove(); })();
});
byId('undo').addEventListener('click', () => {
  engine.abort(); busy = false; const count = game.undoDecision();
  if (!count) { showToast('Немає ходу для скасування'); return; }
  selected = null; lastMove = null; scene.sync(game.chess); scene.setHighlights(null, [], null); renderUi();
});
byId('hint').addEventListener('click', () => {
  if (busy || !game.isHumanTurn()) return;
  const moves = game.legalMoves(); const move = moves[Math.floor(Math.random() * moves.length)];
  if (move) { selected=move.from;scene.setHighlights(move.from, [move.to], lastMove); showToast(`Спробуйте ${move.from}–${move.to}`); }
});
byId('camera').addEventListener('click', () => { cameraMode = (cameraMode + 1) % 3; if (cameraMode === 1) scene.topCamera(); else if (cameraMode === 2) scene.flipCamera(); else scene.resetCamera(); });
const menuSound=byId('menu-sound');
function syncSound(){
  menuSound.innerHTML=volumeIcon(audio.enabled);
  menuSound.setAttribute('aria-pressed',String(audio.enabled));
  byId('sound').innerHTML=`${audio.enabled ? '♪' : '×'}<br>Звук`;
}
syncSound();
menuSound.onclick=()=>byId('sound').click();
byId('sound').addEventListener('click', () => {
  audio.toggle(); syncSound();
  if(menu.classList.contains('hidden'))showToast(audio.enabled?'Звук увімкнено':'Звук вимкнено');
});
byId('theme').addEventListener('click', () => { game.theme = game.theme === 'sunset' ? 'blue' : 'sunset'; scene.setTheme(game.theme); if(!room.active)game.save(); byId('theme').textContent = game.theme === 'blue' ? 'Вечірнє небо' : 'Синя година'; });
byId('menu-button').addEventListener('click', () => { if(room.active)return room.leave(); engine.abort(); busy = false; menu.classList.remove('hidden'); continueButton.hidden = !GameController.hasSave(); });
function requestAction(action:Action){
  if(busy||pending||!room.online)return;
  pending=room.send(undefined,action);
  renderUi();
}
byId('draw').onclick=()=>requestAction(room.state?.offered?'accept':'draw');
byId('decline').onclick=()=>requestAction('decline');
byId('resign').onclick=()=>{if(confirm('Здатися й завершити партію?'))requestAction('resign');};
byId('rematch').onclick=()=>room.active?requestAction('rematch'):start(game.playerColor,game.difficulty);
byId('save-pgn').addEventListener('click', () => {
  const end=room.state?.end;
  if(end)game.chess.setHeader('Result',end.winner===null?'1/2-1/2':end.winner==='w'?'1-0':'0-1');
  const blob = new Blob([game.chess.pgn()], { type: 'application/x-chess-pgn' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'tykha-vershyna.pgn'; link.click(); URL.revokeObjectURL(link.href);
});
byId('result-menu').addEventListener('click', () => { if(room.active)return room.leave(); resultModal.classList.add('hidden'); menu.classList.remove('hidden'); });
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
    round=state.round;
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
    document.querySelector('.actions')!.classList.add('online-actions');
  }
  pending=false;
  const count=game.chess.history().length;
  if(state.end){
    promotion.classList.add('hidden');
    game.phase='finished';
    selected=null;scene.setHighlights(null,[],lastMove);
  }
  if(!first && state.moves.length===count){renderUi();return;}
  selected=null;
  promotion.classList.add('hidden');
  busy=true;
  try{
    for(const entry of state.moves.slice(count)){
      const move=game.moveUci(entry.uci);
      if(!move)throw Error('Invalid room history');
      lastMove=[move.from,move.to];
      if(!first && state.moves.length===count+1){
        scene.setHighlights(null,[]);
        await present(move,entry.exit);
        audio.play(move.captured?'capture':game.chess.inCheck()?'check':'move');
      }
    }
    scene.sync(game.chess);
    scene.setHighlights(null,[],lastMove);
    game.phase=state.end?'finished':'human';
    await finishIfNeeded();
  }finally{busy=false;renderUi();}
}

const room=new Online(receive,renderUi,showToast);
window.setInterval(paintClocks,250);
scene.sync(game.chess); renderUi();
startTelegram();
if(!room.active && !invitedRoom)void engine.init().then(renderUi);
