import { PUZZLES, type Puzzle } from '../data/puzzles';

export type Level = 'facile' | 'medio' | 'difficile';

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

/** The daily puzzle for a level and a date: one of 7 puzzles per level,
 *  rotating by day of year. */
export function puzzleFor(level: Level, date: Date): Puzzle {
  const start = new Date(date.getFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start.getTime()) / 86400000);
  const list = PUZZLES.filter((p) => p.level === level);
  return list[((doy % list.length) + list.length) % list.length];
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** Level the user picked on the homepage before coming to the game page. */
export function storedLevel(): Level | null {
  try {
    const s = localStorage.getItem('cg-level');
    if (s === 'facile' || s === 'medio' || s === 'difficile') return s;
    return null;
  } catch {
    return null;
  }
}

export function storeLevel(level: Level): void {
  try {
    localStorage.setItem('cg-level', level);
  } catch {
    // storage unavailable; the game page just opens on Medio
  }
}
