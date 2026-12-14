import { describe, expect, it } from 'vitest';
import type { Square } from 'chess.js';
import { FILES, isLightSquare, squareToWorld, worldToSquare } from '../src/game/coordinates';

describe('координати дошки', () => {
  it('перетворює всі 64 поля туди й назад', () => {
    for (const file of FILES) for (let rank = 1; rank <= 8; rank += 1) {
      const square = `${file}${rank}` as Square; const world = squareToWorld(square);
      expect(worldToSquare(world.x, world.z)).toBe(square);
    }
  });
  it('має правильні кути та колір h1', () => {
    expect(squareToWorld('a1')).toEqual({ x: -3.5, z: 3.5 });
    expect(squareToWorld('h8')).toEqual({ x: 3.5, z: -3.5 });
    expect(isLightSquare('h1')).toBe(true);
  });
});
