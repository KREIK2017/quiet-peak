import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';

describe('правила шахів', () => {
  it('відхиляє e2-e5 та приймає e2-e4', () => {
    const game = new Chess(); expect(() => game.move({ from: 'e2', to: 'e5' })).toThrow();
    expect(game.move({ from: 'e2', to: 'e4' })?.san).toBe('e4');
  });
  it('розпізнає мат дурня', () => {
    const game = new Chess(); ['f3','e5','g4','Qh4#'].forEach((move) => game.move(move)); expect(game.isCheckmate()).toBe(true);
  });
  it('підтримує рокіровку та en passant', () => {
    const castle = new Chess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1'); expect(castle.moves()).toContain('O-O'); expect(castle.moves()).toContain('O-O-O');
    const passant = new Chess('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2'); expect(passant.move({ from:'e5',to:'d6' })?.flags).toContain('e'); expect(passant.get('d5')).toBeUndefined();
  });
  it('дає стартові perft 400 і 8902', () => {
    const game = new Chess(); expect(game.perft(2)).toBe(400); expect(game.perft(3)).toBe(8902);
  });
});
