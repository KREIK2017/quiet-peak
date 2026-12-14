import {it,expect} from 'vitest';
import {Chess} from 'chess.js';
import {fresh,play,remaining,side,timeout} from '../src/game/Match';

it('годинник починається після входу обох гравців і враховує взяття',()=>{
  const m=fresh(3), g=new Chess();
  expect(timeout(m,g,999999)).toBe(false);
  m.start=1000;
  play(m,g,'w',{ply:0,uci:'e2e4'},2000);
  expect(m.clock.w).toBe(179000);
  play(m,g,'b',{ply:1,uci:'d7d5'},3600);
  play(m,g,'w',{ply:2,uci:'e4d5'},5200);
  expect(remaining(m,'b',13200)).toBe(179000);
  expect(remaining(m,'b',15200)).toBe(178000);
  expect(timeout(m,g,193200)).toBe(true);
  expect(m.end?.winner).toBe('w');
  expect(play(m,g,'b',{ply:3,uci:'d8d5'},193201)).toBe(false);
});
it('пропозиція нічиєї, реванш за згодою, зміна кольорів та відхилення старих команд',()=>{
  const m=fresh(),g=new Chess();
  expect(play(m,g,'w',{ply:0,action:'draw'},5)).toBe(true);
  expect(play(m,g,'w',{ply:0,action:'accept'},6)).toBe(false);
  play(m,g,'b',{ply:0,action:'accept'},7);
  expect(m.end?.winner).toBeNull();
  play(m,g,'w',{ply:0,action:'rematch'},8);
  expect(m.round).toBe(1);
  play(m,g,'b',{ply:0,action:'rematch'},9);
  expect(side('w',m.round)).toBe('b');
  expect(m.end).toBeUndefined();
  expect(play(m,g,'b',{round:1,ply:0,action:'resign'},10)).toBe(false);
  expect(play(m,g,'b',{round:2,ply:0,action:'resign'},11)).toBe(true);
  expect(m.end?.winner).toBe('w');
});
