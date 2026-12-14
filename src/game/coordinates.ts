import type { Square } from 'chess.js';

export const FILES = 'abcdefgh';

export function squareToWorld(square: Square): { x: number; z: number } {
  const file = FILES.indexOf(square[0] ?? '');
  const rank = Number(square[1]);
  if (file < 0 || rank < 1 || rank > 8) throw new Error(`Некоректне поле: ${square}`);
  return { x: file - 3.5, z: 4.5 - rank };
}

export function worldToSquare(x: number, z: number): Square | null {
  const file = Math.floor(x + 4);
  const rank = 8 - Math.floor(z + 4);
  if (file < 0 || file > 7 || rank < 1 || rank > 8) return null;
  return `${FILES[file]}${rank}` as Square;
}

export function isLightSquare(square: Square): boolean {
  const file = FILES.indexOf(square[0] ?? '');
  const rank = Number(square[1]);
  return (file + rank) % 2 === 0;
}
