// Generatore di cruciverba in TypeScript: porta di
// cruciverba_work/generate_puzzles.py (can_place / place / all_runs /
// build_one / number_grid). Legge una lista generica di parole con
// definizione, quindi aggiungere parole al dizionario non richiede
// modifiche qui. Il seme è una stringa (data + sale): la stessa stringa
// dà sempre lo stesso schema, così tutti vedono lo stesso cruciverba
// nello stesso giorno e domani lo schema è diverso.

import type { DailyWord } from '../data/dailyWords';
import type { Puzzle, PuzzleWord } from '../data/puzzles';
import { mulberry32 } from './wordSearch';

export const ACROSS = 0;
export const DOWN = 1;
export type Direction = typeof ACROSS | typeof DOWN;

type Grid = (string | null)[][];

function emptyGrid(n: number): Grid {
  return Array.from({ length: n }, () => Array<string | null>(n).fill(null));
}

/** Hash FNV-1a di una stringa in un numero a 32 bit (stesso algoritmo di
 *  dateSeed in dailyGame.ts, ma locale: questo modulo non dipende da
 *  dailyGame). */
export function hashSeed(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Mescola una copia della lista con il seme dato (Fisher-Yates). */
export function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Quanti incroci dà piazzare la parola qui; 0 = non si può piazzare. */
function canPlace(grid: Grid, word: string, row: number, col: number, dir: Direction): number {
  const n = grid.length;
  const dr = dir === ACROSS ? 0 : 1;
  const dc = dir === ACROSS ? 1 : 0;
  const endR = row + dr * (word.length - 1);
  const endC = col + dc * (word.length - 1);
  if (endR >= n || endC >= n) return 0;
  // La casella prima e dopo la parola deve essere vuota o fuori griglia.
  const br = row - dr;
  const bc = col - dc;
  if (br >= 0 && br < n && bc >= 0 && bc < n && grid[br][bc] !== null) return 0;
  const ar = endR + dr;
  const ac = endC + dc;
  if (ar >= 0 && ar < n && ac >= 0 && ac < n && grid[ar][ac] !== null) return 0;
  let crossings = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    const cell = grid[r][c];
    if (cell !== null) {
      if (cell !== word[i]) return 0;
      crossings += 1;
    } else {
      // I vicini perpendicolari devono essere vuoti, altrimenti si forma
      // una parola non voluta.
      const pr1 = r + dc;
      const pc1 = c + dr;
      const pr2 = r - dc;
      const pc2 = c - dr;
      if (pr1 >= 0 && pr1 < n && pc1 >= 0 && pc1 < n && grid[pr1][pc1] !== null) return 0;
      if (pr2 >= 0 && pr2 < n && pc2 >= 0 && pc2 < n && grid[pr2][pc2] !== null) return 0;
    }
  }
  return crossings;
}

function place(grid: Grid, word: string, row: number, col: number, dir: Direction): void {
  const dr = dir === ACROSS ? 0 : 1;
  const dc = dir === ACROSS ? 1 : 0;
  for (let i = 0; i < word.length; i++) {
    grid[row + dr * i][col + dc * i] = word[i];
  }
}

interface Run {
  word: string;
  row: number;
  col: number;
  dir: Direction;
}

/** Ogni sequenza massima di lettere in orizzontale e verticale, da 2 in su. */
function allRuns(grid: Grid): Run[] {
  const n = grid.length;
  const runs: Run[] = [];
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (grid[r][c] !== null) {
        const start = c;
        while (c < n && grid[r][c] !== null) c++;
        if (c - start >= 2) {
          runs.push({
            word: grid[r].slice(start, c).join(''),
            row: r,
            col: start,
            dir: ACROSS,
          });
        }
      } else {
        c++;
      }
    }
  }
  for (let c = 0; c < n; c++) {
    let r = 0;
    while (r < n) {
      if (grid[r][c] !== null) {
        const start = r;
        while (r < n && grid[r][c] !== null) r++;
        if (r - start >= 2) {
          let word = '';
          for (let i = start; i < r; i++) word += grid[i][c];
          runs.push({ word, row: start, col: c, dir: DOWN });
        }
      } else {
        r++;
      }
    }
  }
  return runs;
}

interface Placed {
  word: string;
  clue: string;
  row: number;
  col: number;
  dir: Direction;
}

/** Costruisce uno schema con il riempimento greedy. Restituisce null se
 *  la griglia non è valida (una sequenza non è una parola piazzata, o una
 *  parola è stata inghiottita come prefisso). Il numero di parole
 *  piazzate può essere sotto il bersaglio: spetta al chiamante
 *  (generateCrossword) decidere se basta.
 *  Con randomFirst, la prima parola non è sempre la più lunga ma una a
 *  caso tra le più lunghe: con liste piccole (bambini) cambia l'ancora
 *  dello schema e gli schemi dei giorni diversi si assomigliano meno. */
export function buildCrossword(
  words: DailyWord[],
  size: number,
  target: number,
  rng: () => number,
  options: { randomFirst?: boolean } = {},
): { grid: string[]; placed: Placed[] } | null {
  const pool = words.filter((w) => w.answer.length >= 3 && w.answer.length <= size);
  if (pool.length === 0) return null;
  const ordered = seededShuffle(pool, rng).sort((a, b) => b.answer.length - a.answer.length);
  const grid = emptyGrid(size);
  const placed: Placed[] = [];
  let first: DailyWord;
  let remaining: DailyWord[];
  if (options.randomFirst) {
    const maxLen = ordered[0].answer.length;
    const longest = ordered.filter((w) => w.answer.length === maxLen);
    first = longest[Math.floor(rng() * longest.length)];
    remaining = ordered.filter((w) => w !== first);
  } else {
    first = ordered[0];
    remaining = ordered.slice(1);
  }
  const row = Math.floor(size / 2);
  const col = Math.max(0, Math.floor((size - first.answer.length) / 2));
  place(grid, first.answer, row, col, ACROSS);
  placed.push({ word: first.answer, clue: first.clue, row, col, dir: ACROSS });
  // Passi greedy: si aggiunge sempre il piazzamento con più incroci.
  for (let pass = 0; pass < 60; pass++) {
    if (placed.length >= target) break;
    let best: { crossings: number; r: number; c: number; d: Direction; word: DailyWord } | null =
      null;
    const shuffled = seededShuffle(remaining, rng);
    for (const word of shuffled.slice(0, 40)) {
      let top: { crossings: number; r: number; c: number; d: Direction } | null = null;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          for (const d of [ACROSS, DOWN] as Direction[]) {
            const x = canPlace(grid, word.answer, r, c, d);
            if (x >= 1 && (top === null || x > top.crossings)) {
              top = { crossings: x, r, c, d };
            }
          }
        }
      }
      if (top !== null && (best === null || top.crossings > best.crossings)) {
        best = { ...top, word };
      }
    }
    if (best === null) break;
    place(grid, best.word.answer, best.r, best.c, best.d);
    placed.push({ word: best.word.answer, clue: best.word.clue, row: best.r, col: best.c, dir: best.d });
    remaining = remaining.filter((w) => w.answer !== best.word.answer);
  }
  // Controllo: ogni sequenza nella griglia deve essere una parola piazzata.
  const placedWords = new Set(placed.map((p) => p.word));
  for (const run of allRuns(grid)) {
    if (!placedWords.has(run.word)) return null;
  }
  // Controllo: ogni parola piazzata deve essere ancora l'inizio di una
  // sequenza (una parola dopo può averla inghiottita come prefisso).
  for (const p of placed) {
    const dr = p.dir === ACROSS ? 0 : 1;
    const dc = p.dir === ACROSS ? 1 : 0;
    let starts: boolean;
    if (p.dir === ACROSS) {
      starts =
        (p.col === 0 || grid[p.row][p.col - 1] === null) &&
        p.col + 1 < size &&
        grid[p.row][p.col + 1] !== null;
    } else {
      starts =
        (p.row === 0 || grid[p.row - 1][p.col] === null) &&
        p.row + 1 < size &&
        grid[p.row + 1][p.col] !== null;
    }
    if (!starts) return null;
    let run = '';
    let rr = p.row;
    let cc = p.col;
    while (rr >= 0 && rr < size && cc >= 0 && cc < size && grid[rr][cc] !== null) {
      run += grid[rr][cc];
      rr += dr;
      cc += dc;
    }
    if (run !== p.word) return null;
  }
  const gridRows = grid.map((r) => r.map((ch) => (ch === null ? '#' : ch)).join(''));
  return { grid: gridRows, placed };
}

/** Numera le caselle e ordina le parole come un cruciverba vero. */
function numberGrid(
  gridRows: string[],
  placed: Placed[],
): { grid: string[]; words: PuzzleWord[] } {
  const n = gridRows.length;
  const grid = gridRows.map((row) => row.split(''));
  const numbers = new Map<string, number>();
  let num = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === '#') continue;
      const startsAcross =
        (c === 0 || grid[r][c - 1] === '#') && c + 1 < n && grid[r][c + 1] !== '#';
      const startsDown =
        (r === 0 || grid[r - 1][c] === '#') && r + 1 < n && grid[r + 1][c] !== '#';
      if (startsAcross || startsDown) {
        num += 1;
        numbers.set(`${r},${c}`, num);
      }
    }
  }
  const words: PuzzleWord[] = placed.map((p) => ({
    number: numbers.get(`${p.row},${p.col}`) ?? 0,
    direction: p.dir === ACROSS ? 'across' : 'down',
    row: p.row,
    col: p.col,
    answer: p.word,
    clue: p.clue,
  }));
  words.sort((a, b) => a.number - b.number || (a.direction < b.direction ? -1 : 1));
  return { grid: gridRows, words };
}

export interface GenerateOptions {
  /** Tentativi con semi diversi prima di arrendersi (il primo usa il seme
   *  così com'è, gli altri aggiungono un suffisso). */
  maxAttempts?: number;
  /** Accetta subito il primo tentativo con almeno queste parole (di
   *  solito = target). Se nessun tentativo lo raggiunge, si prende il
   *  migliore, purché abbia almeno il 70% del bersaglio. Un valore più
   *  basso del bersaglio mantiene più varietà tra i giorni. */
  minAccept?: number;
  /** Se vero, la prima parola è una a caso tra le più lunghe invece
   *  della più lunga: utile con liste piccole, per variare lo schema. */
  randomFirst?: boolean;
}

/** Genera uno schema per un giorno: prova fino a maxAttempts volte con semi
 *  derivati dalla stringa del seme e restituisce il primo che raggiunge
 *  minAccept, altrimenti il migliore (più parole piazzate). Accetta solo
 *  uno schema con almeno il 70% del bersaglio, altrimenti null. La stessa
 *  stringa del seme dà sempre lo stesso schema. */
export function generateCrossword(
  words: DailyWord[],
  size: number,
  target: number,
  seed: string,
  id: string,
  level: Puzzle['level'],
  options: GenerateOptions = {},
): Puzzle | null {
  const maxAttempts = options.maxAttempts ?? 8;
  const minAccept = options.minAccept ?? target;
  const floor = Math.ceil(target * 0.7);
  let best: { grid: string[]; placed: Placed[] } | null = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const seedStr = attempt === 0 ? seed : `${seed}:t${attempt}`;
    const rng = mulberry32(hashSeed(seedStr));
    const built = buildCrossword(words, size, target, rng, {
      randomFirst: options.randomFirst ?? false,
    });
    if (built === null) continue;
    if (built.placed.length >= minAccept) {
      const { grid, words: entries } = numberGrid(built.grid, built.placed);
      return { id, level, size, grid, words: entries };
    }
    if (best === null || built.placed.length > best.placed.length) best = built;
  }
  if (best === null || best.placed.length < floor) return null;
  const { grid, words: entries } = numberGrid(best.grid, best.placed);
  return { id, level, size, grid, words: entries };
}
