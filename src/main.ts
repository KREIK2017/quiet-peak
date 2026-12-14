import './styles.css';
import { cinema } from './Cinema';
import { titles } from './scene/Acts';
import { type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { GameController, type Difficulty } from './game/GameController';
import { ChessScene } from './scene/ChessScene';
import { ChessEngine } from './engine/ChessEngine';
import { GameAudio } from './audio/GameAudio';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Відсутній кореневий елемент застосунку');

app.innerHTML = `
  <main class="shell">
    <div class="scene" id="scene"></div>
    <header class="brand"><h1>Тиха вершина</h1><p>партія над хмарами</p></header>
    <aside class="panel" aria-label="Панель партії">
      <div class="opponent"><div class="avatar" aria-hidden="true">♞</div><div><strong>Олекса</strong><span class="muted" id="engine-level">локальний суперник</span></div></div>
      <div class="status"><strong id="turn-status">Оберіть нову партію</strong><span id="last-status">Дошка готова</span></div>
      <div class="captured" id="captured" aria-label="Взяті фігури"></div>
      <section class="history"><h2>Запис партії</h2><div class="moves" id="moves"></div></section>
      <div class="actions">
        <button id="undo" title="Скасувати останнє рішення">↶<br>Назад</button>
        <button id="hint" title="Показати легальний хід">◇<br>Підказка</button>
        <button id="camera" title="Вигляд згори">⌖<br>Камера</button>
        <button id="sound" title="Увімкнути або вимкнути звук">♪<br>Звук</button>
      </div>
      <div class="footer-actions mobile-row"><button id="theme">Синя година</button><button id="menu-button">До меню</button></div>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <span class="eyebrow">3D-шахи проти ШІ</span><h2>Тиха<br>вершина</h2>
        <p>Некваплива партія на кам'яній терасі над вечірніми Карпатами. Усі обчислення залишаються на вашому пристрої.</p>
        <div class="settings">
          <label>Ваш колір<select id="color"><option value="w">Білі</option><option value="b">Чорні</option><option value="random">Випадково</option></select></label>
          <label>Сила суперника<select id="difficulty"><option value="student">Учень</option><option value="tactician">Тактик</option><option value="master">Майстер</option></select></label>
        </div>
        <div class="menu-buttons"><button class="primary" id="new-game">Нова партія</button><button id="continue">Продовжити</button><button id="cinema">Кінотеатр</button></div>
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
  byId('engine-level').textContent = `${difficultyName(game.difficulty)} • ${engine.mode === 'stockfish' ? 'Stockfish' : 'резервний ШІ'}`;
  const outcome = game.result();
  if (outcome) status.textContent = `${outcome.title} — ${outcome.reason}`;
  else if (busy || !game.isHumanTurn()) status.textContent = 'Олекса обмірковує хід…';
  else status.textContent = game.chess.inCheck() ? 'Ваш хід — шах!' : 'Ваш хід';
  lastStatus.textContent = history.length ? `Останній хід: ${history.at(-1)?.san ?? ''}` : 'Початкова позиція';
  moves.parentElement?.scrollTo({ top: moves.parentElement.scrollHeight });
}

async function screening(action:()=>Promise<void>){
  const controls=['camera','undo','hint','menu-button'].map(id=>byId<HTMLButtonElement>(id));
  controls.forEach(button=>button.disabled=true);
  try { await action(); }
  finally { controls.forEach(button=>button.disabled=false); }
}

async function present(move:Move){
  game.save();
  await screening(async()=>{
    if(move.captured){
      const exit=await scene.animateCapture(move.from,move.to,move.color,move.isEnPassant());
      if(exit) showToast(titles[exit]);
    } else await scene.animateMove(move.from,move.to);
    scene.sync(game.chess);
    lastMove=[move.from,move.to];
    scene.setHighlights(null,[],lastMove);
  });
}

async function finishIfNeeded(): Promise<boolean> {
  const outcome = game.result(); if (!outcome) return false;
  game.phase = 'finished'; game.save();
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
  if (busy) return;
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
  if(scene.cinema)return;
  if (busy || game.phase === 'finished' || !game.isHumanTurn() || !menu.classList.contains('hidden')) return;
  const piece = game.chess.get(square);
  if (!selected) {
    if (piece?.color !== game.playerColor) return;
    selected = square; const legal = game.legalMoves(square).map((m) => m.to); scene.setHighlights(selected, legal, lastMove);
    announcer.textContent = `Обрано поле ${square}`; return;
  }
  if (piece?.color === game.playerColor) { selected = square; scene.setHighlights(selected, game.legalMoves(square).map((m) => m.to), lastMove); return; }
  const from = selected; selected = null;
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
  if (move) { scene.setHighlights(move.from, [move.to], lastMove); showToast(`Спробуйте ${move.from}–${move.to}`); }
});
byId('camera').addEventListener('click', () => { cameraMode = (cameraMode + 1) % 3; if (cameraMode === 1) scene.topCamera(); else if (cameraMode === 2) scene.flipCamera(); else scene.resetCamera(); });
byId('sound').addEventListener('click', () => { const enabled = audio.toggle(); byId('sound').innerHTML = `${enabled ? '♪' : '×'}<br>Звук`; showToast(enabled ? 'Звук увімкнено' : 'Звук вимкнено'); });
byId('theme').addEventListener('click', () => { game.theme = game.theme === 'sunset' ? 'blue' : 'sunset'; scene.setTheme(game.theme); game.save(); byId('theme').textContent = game.theme === 'blue' ? 'Вечірнє небо' : 'Синя година'; });
byId('menu-button').addEventListener('click', () => { engine.abort(); busy = false; menu.classList.remove('hidden'); continueButton.hidden = !GameController.hasSave(); });
byId('rematch').addEventListener('click', () => start(game.playerColor, game.difficulty));
byId('save-pgn').addEventListener('click', () => {
  const blob = new Blob([game.chess.pgn()], { type: 'application/x-chess-pgn' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'tykha-vershyna.pgn'; link.click(); URL.revokeObjectURL(link.href);
});
byId('result-menu').addEventListener('click', () => { resultModal.classList.add('hidden'); menu.classList.remove('hidden'); });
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

scene.sync(game.chess); renderUi(); void engine.init().then(renderUi);
