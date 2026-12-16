import {afterEach,expect,it,vi} from 'vitest';
import {Chess} from 'chess.js';
import {GameController} from '../src/game/GameController';
import {archive,chooseCapture,decodeClip,encodeClip,highlights,lastReel,notation} from '../src/game/highlights';

function storage(){
  const data=new Map<string,string>();
  vi.stubGlobal('localStorage',{
    setItem:(key:string,value:string)=>data.set(key,value),
    getItem:(key:string)=>data.get(key)??null,
  });
  return data;
}
afterEach(()=>vi.unstubAllGlobals());

function moves(line:string){
  const board=new Chess();
  return line.split(' ').map(m=>board.move(m));
}

it('preserves the exact rare capture and the separate ending after reload',()=>{
  const data=storage();
  const line=moves('e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#');
  const source=archive(line,{7:{exit:'pterodactyl'}},'b','blue');
  expect(source.clips.map(c=>c.kind)).toEqual(['pterodactyl','court']);
  const loaded=lastReel()!;
  expect(loaded).toEqual(source);
  expect(notation(loaded.clips[0]!)).toBe('4. Qxf7#');
  expect(loaded.clips[0]!.move.before).toBe(line[6]!.before);
  expect(new Chess(loaded.clips[0]!.move.after).isCheckmate()).toBe(true);
  expect(data.size).toBe(1);
});

it('does not replace a missing capture with a newly rolled animation',()=>{
  const line=moves('e4 d5 exd5');
  expect(highlights(line,{})[0]?.kind).toBe('move');
  expect(highlights(line,{3:{exit:'slap'}})[0]?.exit).toBeUndefined();
  expect(highlights([] ,{})).toEqual([]);
  expect(highlights(moves('f3 e5 g4 Qh4#'),{})[0]?.kind).toBe('throne');
});

it('reconstructs en passant and a promoted pawn from the game position',()=>{
  const ep=highlights(moves('e4 a6 e5 d5 exd6'),{5:{exit:'shield'}})[0]!;
  expect(ep.move.isEnPassant()).toBe(true);
  expect(new Chess(ep.move.before).get('d5')?.color).toBe('b');
  expect(new Chess(ep.move.after).get('d5')).toBeUndefined();
  const promotion=highlights(moves('a4 h5 a5 h4 a6 h3 axb7 hxg2 bxa8=N'),{9:{exit:'piano'}})[0]!;
  expect(new Chess(promotion.move.after).get('a8')?.type).toBe('n');
});

it('keeps the reaction square distinct from the moving piece',()=>{
  const line=moves('e4 d5 Qg4');
  const clip=highlights(line,{3:{queen:'g4'}})[0]!;
  expect(clip).toMatchObject({kind:'disbelief',queen:'g4'});
  expect(highlights(line,{3:{queen:'d8'}})[0]?.kind).toBe('move');
});

it('removes annotations with undone moves and starts rematches clean',()=>{
  storage();
  const game=new GameController();
  game.newGame('w','student',true);
  game.moveUci('e2e4');
  game.moveUci('d7d5');
  const capture=game.moveUci('e4d5')!;
  const exit=chooseCapture(game.notes,3,capture);
  game.save();
  const resumed=new GameController();
  expect(resumed.load(true)).toBe(true);
  expect(resumed.notes[3]?.exit).toBe(exit);
  resumed.undoDecision();
  expect(resumed.notes).toEqual({});
  resumed.moveUci('e4e5');
  resumed.save();
  expect(game.load(true)).toBe(true);
  expect(game.notes).toEqual({});
  game.newGame('b','master');
  expect(game.notes).toEqual({});
});

it('storage failure does not block the current reel',()=>{
  vi.stubGlobal('localStorage',{setItem:()=>{throw Error('quota')}});
  expect(archive(moves('e4 e5'),{},'w','blue').clips).toHaveLength(1);
  expect(lastReel()).toBeUndefined();
});

it('shares only the selected position, animation, perspective and theme',()=>{
  const examples=[
    highlights(moves('e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#'),{7:{exit:'judgement'}}),
    highlights(moves('e4 a6 e5 d5 exd6'),{5:{exit:'shield'}}),
    highlights(moves('a4 h5 a5 h4 a6 h3 axb7 hxg2 bxa8=N'),{9:{exit:'piano'}}),
    highlights(moves('f3 e5 g4 Qh4#'),{}),
    highlights(moves('e4 d5 Qg4'),{3:{queen:'g4'}})
  ];
  for(const clips of examples){
    for(const clip of clips){
      const reel={clips,color:'b',theme:'blue'} as const;
      const encoded=encodeClip(reel,clip);
      expect(encoded).toMatch(/^[a-zA-Z0-9_-]+$/);
      const decoded=decodeClip(encoded);
      expect(decoded).toEqual({clips:[clip],color:'b',theme:'blue'});
      expect(notation(decoded!.clips[0]!)).toBe(notation(clip));
    }
  }
});

it('ignores malformed clip links, illegal moves and mismatched scenes',()=>{
  const fen=new Chess().fen();
  for(const invalid of [
    '', 'x'.repeat(257),'🤔',btoa('hello'),btoa('bad|e2e4|move|||b|blue'),
    btoa([fen,'e2e5','move','','','b','blue'].join('|')),
    btoa([fen,'e2e4','court','','','w','sunset'].join('|')),
    btoa([fen,'e2e4','shield','shield','','w','sunset'].join('|')),
    btoa([fen,'e2e4','move','','','x','blue'].join('|'))
  ])expect(decodeClip(invalid)).toBeUndefined();
});
