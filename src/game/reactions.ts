import {Chess,type Move,type Square} from 'chess.js';

// Only called after a human move against the engine. A pinned attacker
// or a defender that cannot legally recapture must not count.
export function exposedQueen(game:Chess,last:Move):Square|undefined{
  if(game.turn()===last.color || game.isGameOver())return;
  for(const capture of game.moves({verbose:true})){
    if(capture.captured!=='q')continue;
    const square=capture.to;
    if(last.to!==square){
      const before=new Chess(last.before);
      if(before.isAttacked(square,game.turn())&&!before.isAttacked(square,last.color))continue;
    }
    const after=new Chess(capture.after);
    if(!after.moves({verbose:true}).some(reply=>reply.to===square))return square;
  }
}

export function idleBeat(seconds:number,index:number,count=32){
  // Let one piece at a time nod off. A fresh move resets the sequence.
  if(seconds<12)return 0;
  const slots=Math.max(count,8);
  const order=(index*37)%slots;
  const phase=(seconds-12+((slots-order)%slots)*1.6)%(slots*1.6);
  return phase<1.6?Math.sin(phase*Math.PI/1.6)**2:0;
}
