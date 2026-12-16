import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import {validNote,type Notes} from './highlights';

export type Difficulty = 'student' | 'tactician' | 'master';
export type GamePhase = 'human' | 'engine' | 'animating' | 'promotion' | 'finished';

export interface SavedGame {
  version: 1;
  playerColor: Color;
  difficulty: Difficulty;
  moves: string[];
  notes?:Notes;
  theme: 'sunset' | 'blue';
}

export interface ResultInfo { title: string; reason: string }

const SAVE_KEY = 'quiet-peak-game-v1';

export class GameController {
  localPair=false;
  notes:Notes={};
  readonly chess = new Chess();
  playerColor: Color = 'w';
  difficulty: Difficulty = 'student';
  phase: GamePhase = 'human';
  theme: 'sunset' | 'blue' = 'sunset';

  newGame(color: Color, difficulty: Difficulty, localPair=false): void {
    this.localPair=localPair;
    this.notes={};
    this.chess.reset();
    this.playerColor = color;
    this.difficulty = difficulty;
    this.phase = this.isHumanTurn() ? 'human' : 'engine';
    this.save();
  }

  isHumanTurn(): boolean { return this.localPair || this.chess.turn() === this.playerColor; }
  legalMoves(square?: Square): Move[] {
    return this.chess.moves(square ? { square, verbose: true } : { verbose: true }) as Move[];
  }

  move(from: Square, to: Square, promotion?: PieceSymbol): Move | null {
    try { return this.chess.move({ from, to, promotion }); } catch { return null; }
  }

  moveUci(uci: string): Move | null {
    return this.move(uci.slice(0, 2) as Square, uci.slice(2, 4) as Square, uci[4] as PieceSymbol | undefined);
  }

  needsPromotion(from: Square, to: Square): boolean {
    return this.legalMoves(from).some((m) => m.to === to && Boolean(m.promotion));
  }

  undoDecision(): number {
    const history = this.chess.history({ verbose: true }) as Move[];
    if (!history.length) return 0;
    if(this.localPair){delete this.notes[history.length];this.chess.undo();this.phase='human';this.save();return 1;}
    let undone = 0;
    const last = history.at(-1);
    if (last?.color !== this.playerColor) { this.chess.undo(); undone += 1; }
    const now = this.chess.history({ verbose: true }) as Move[];
    if (now.at(-1)?.color === this.playerColor) { this.chess.undo(); undone += 1; }
    for(let i=0;i<undone;i++)delete this.notes[history.length-i];
    this.phase = this.isHumanTurn() ? 'human' : 'engine';
    this.save();
    return undone;
  }

  result(): ResultInfo | null {
    if (this.chess.isCheckmate()) {
      const humanWon = this.chess.turn() !== this.playerColor;
      return { title: humanWon ? 'Перемога' : 'Поразка', reason: 'Мат' };
    }
    if (this.chess.isStalemate()) return { title: 'Нічия', reason: 'Пат' };
    if (this.chess.isInsufficientMaterial()) return { title: 'Нічия', reason: 'Недостатньо матеріалу' };
    if (this.chess.isThreefoldRepetition()) return { title: 'Нічия', reason: 'Триразове повторення позиції' };
    if (this.chess.isDrawByFiftyMoves()) return { title: 'Нічия', reason: 'Правило 50 ходів' };
    return null;
  }

  save(): void {
    const data: SavedGame = {
      version: 1,
      playerColor: this.playerColor,
      difficulty: this.difficulty,
      notes:this.notes,
      moves: (this.chess.history({ verbose: true }) as Move[]).map((m) => `${m.from}${m.to}${m.promotion ?? ''}`),
      theme: this.theme,
    };
    try { localStorage.setItem(this.localPair?SAVE_KEY+'-pair':SAVE_KEY, JSON.stringify(data)); } catch { /* private mode */ }
  }

  static hasSave(pair=false): boolean { try { return Boolean(localStorage.getItem(pair?SAVE_KEY+'-pair':SAVE_KEY)); } catch { return false; } }
  load(pair=false): boolean {
    try {
      const data = JSON.parse(localStorage.getItem(pair?SAVE_KEY+'-pair':SAVE_KEY) ?? '') as SavedGame;
      if (data.version !== 1 || !Array.isArray(data.moves)) return false;
      this.chess.reset();
      this.notes={};
      for (const [i,uci] of data.moves.entries()){
        const move=this.moveUci(uci);
        if(!move)throw new Error('invalid saved move');
        if(data.notes?.[i+1])this.notes[i+1]=validNote(move,data.notes[i+1]);
      }
      this.localPair=pair;
      this.playerColor = data.playerColor;
      this.difficulty = data.difficulty;
      this.theme = data.theme ?? 'sunset';
      this.phase = this.result() ? 'finished' : this.isHumanTurn() ? 'human' : 'engine';
      return true;
    } catch { return false; }
  }
}
