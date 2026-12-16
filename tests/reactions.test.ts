import {it,expect} from 'vitest';
import {Chess} from 'chess.js';
import {exposedQueen,idleBeat} from '../src/game/reactions';

it('detects an undefended queen for either side without changing the game',()=>{
  for(const [fen,uci,target] of [
    ['4k3/8/8/3p4/8/8/4Q3/4K3 w - - 0 1','e2e4','e4'],
    ['4k3/4q3/8/8/3P4/8/8/4K3 b - - 0 1','e7e5','e5'],
    ['4k3/8/8/3p4/4Q3/2N5/8/4K3 w - - 0 1','c3b1','e4']
  ] as const){
    const game=new Chess(fen);
    const move=game.move(uci);
    expect(exposedQueen(game,move)).toBe(target);
    expect(game.fen()).toBe(move.after);
    expect(game.history()).toHaveLength(1);
  }
});

it('ignores a legal recapture, a pinned attacker and unchanged threats',()=>{
  for(const [fen,uci] of [
    ['4k3/8/8/3p4/8/2N5/4Q3/4K3 w - - 0 1','e2e4'],
    ['3k4/8/8/3p4/8/8/4Q3/3RK3 w - - 0 1','e2e4'],
    ['4k3/8/8/3p4/4Q3/8/8/4K3 w - - 0 1','e1d1']
  ] as const){
    const game=new Chess(fen);
    expect(exposedQueen(game,game.move(uci))).toBeUndefined();
  }
});

it('staggered idle reactions never start early or happen together',()=>{
  for(let n=0;n<700;n++){
    const active=Array.from({length:32},(_,i)=>idleBeat(n/10,i)).filter(v=>v>1e-6);
    expect(active.length).toBeLessThanOrEqual(n<120?0:1);
  }
});
