import { Chess, type Move } from 'chess.js';
import type { Difficulty } from '../game/GameController';

const SETTINGS: Record<Difficulty, { skill: number; time: number }> = {
  student: { skill: 0, time: 180 },
  tactician: { skill: 7, time: 500 },
  master: { skill: 16, time: 1200 },
};

export class ChessEngine {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private generation = 0;
  mode: 'stockfish' | 'reserve' = 'stockfish';

  init(): Promise<void> {
    if (this.ready) return this.ready;
    const initialization = new Promise<void>((resolve, reject) => {
      try {
        const worker = new Worker(`${import.meta.env.BASE_URL}engine/stockfish-19-lite-single.js`);
        this.worker = worker;
        const timeout = window.setTimeout(() => reject(new Error('engine timeout')), 8000);
        worker.addEventListener('message', (event) => {
          if (String(event.data).includes('uciok')) {
            worker.postMessage('isready');
          }
          if (String(event.data).includes('readyok')) {clearTimeout(timeout);resolve();}
        });
        worker.addEventListener('error', () => reject(new Error('engine load failed')), { once: true });
        worker.postMessage('uci');
      } catch (error) { reject(error); }
    }).catch((): void => {
      this.mode = 'reserve';
      this.worker?.terminate();
      this.worker = null;
    });
    this.ready = initialization;
    return initialization;
  }

  async choose(fen: string, difficulty: Difficulty): Promise<string | null> {
    const token = ++this.generation;
    await this.init();
    if (token !== this.generation) return null;
    if (!this.worker) return this.reserveMove(fen, difficulty);
    const settings = SETTINGS[difficulty];
    return new Promise((resolve) => {
      const worker = this.worker!;
      const timeout = window.setTimeout(() => {
        cleanup();
        worker.terminate();
        this.worker=null;
        this.mode = 'reserve';
        resolve(this.reserveMove(fen, difficulty));
      }, settings.time + 6000);
      const onMessage = (event: MessageEvent) => {
        const match = String(event.data).match(/^bestmove\s+(\S+)/);
        if (!match) return;
        cleanup();
        resolve(token === this.generation && match[1] !== '(none)' ? match[1] ?? null : null);
      };
      const cleanup = () => { clearTimeout(timeout); worker.removeEventListener('message', onMessage); };
      worker.addEventListener('message', onMessage);
      worker.postMessage(`setoption name Skill Level value ${settings.skill}`);
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go movetime ${settings.time}`);
    });
  }

  abort(): void { this.generation += 1; this.worker?.postMessage('stop'); }
  dispose(): void { this.abort(); this.worker?.terminate(); this.worker = null; }

  private reserveMove(fen: string, difficulty: Difficulty): string | null {
    const game = new Chess(fen);
    const moves = game.moves({ verbose: true }) as Move[];
    if (!moves.length) return null;
    const values: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
    const scored = moves.map((move) => {
      let score = move.captured ? values[move.captured] ?? 0 : 0;
      if (move.promotion) score += values[move.promotion] ?? 0;
      game.move(move);
      if (game.inCheck()) score += 45;
      game.undo();
      return { uci: `${move.from}${move.to}${move.promotion ?? ''}`, score: score + Math.random() * 25 };
    }).sort((a, b) => b.score - a.score);
    const pool = difficulty === 'student' ? Math.min(5, scored.length) : difficulty === 'tactician' ? Math.min(2, scored.length) : 1;
    return scored[Math.floor(Math.random() * pool)]?.uci ?? null;
  }
}
