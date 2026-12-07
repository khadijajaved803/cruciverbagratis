import type { Puzzle, PuzzleWord } from '../data/puzzles';

/** One user entry: the answer and its clue. */
export interface WordEntry {
  answer: string;
  clue: string;
}

export interface BuildResult {
  puzzle: Puzzle;
  unplaced: WordEntry[];
  /** Cells chosen for the hidden word, in order. Empty when no hidden word. */
  hiddenCells: { row: number; col: number; letter: string; index: number }[];
  /** Letters of the hidden word that have no cell in the grid. */
  hiddenMissing: string[];
}

const ACROSS = 0;
const DOWN = 1;

/** Uppercase, no accents, letters only, as Italian crosswords require. */
export function normalizeAnswer(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

/**
 * Parse the user's list: one word per line, the definition after the first
 * separator (tab, pipe, colon, dash with spaces, or comma). A line without
 * a definition still counts, with an empty clue.
 */
export function parseWordList(text: string): { entries: WordEntry[]; skipped: number } {
  const entries: WordEntry[] = [];
  const seen = new Set<string>();
  let skipped = 0;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    let answer = line;
    let clue = '';
    const sep = line.match(/\t|\||\s*:\s*|\s+-\s+|,\s*/);
    if (sep && sep.index !== undefined) {
      answer = line.slice(0, sep.index).trim();
      clue = line.slice(sep.index + sep[0].length).trim();
    }
    const norm = normalizeAnswer(answer);
    if (norm.length < 2) {
      skipped += 1;
      continue;
    }
    if (seen.has(norm)) {
      skipped += 1;
      continue;
    }
    seen.add(norm);
    entries.push({ answer: norm, clue });
  }
  return { entries: entries.slice(0, 30), skipped };
}

type Grid = (string | null)[][];

function emptyGrid(n: number): Grid {
  return Array.from({ length: n }, () => Array<string | null>(n).fill(null));
}

function canPlace(grid: Grid, word: string, row: number, col: number, dir: number): number {
  const n = grid.length;
  const dr = dir === ACROSS ? 0 : 1;
  const dc = dir === ACROSS ? 1 : 0;
  const endR = row + dr * (word.length - 1);
  const endC = col + dc * (word.length - 1);
  if (endR >= n || endC >= n) return 0;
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

function place(grid: Grid, word: string, row: number, col: number, dir: number): void {
  const dr = dir === ACROSS ? 0 : 1;
  const dc = dir === ACROSS ? 1 : 0;
  for (let i = 0; i < word.length; i++) {
    grid[row + dr * i][col + dc * i] = word[i];
  }
}

function allRuns(grid: Grid): { word: string; row: number; col: number; dir: number }[] {
  const n = grid.length;
  const runs: { word: string; row: number; col: number; dir: number }[] = [];
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (grid[r][c] !== null) {
        const start = c;
        while (c < n && grid[r][c] !== null) c += 1;
        if (c - start >= 2) {
          runs.push({ word: grid[r].slice(start, c).join(''), row: r, col: start, dir: ACROSS });
        }
      } else {
        c += 1;
      }
    }
  }
  for (let c = 0; c < n; c++) {
    let r = 0;
    while (r < n) {
      if (grid[r][c] !== null) {
        const start = r;
        while (r < n && grid[r][c] !== null) r += 1;
        if (r - start >= 2) {
          let word = '';
          for (let i = start; i < r; i++) word += grid[i][c];
          runs.push({ word, row: start, col: c, dir: DOWN });
        }
      } else {
        r += 1;
      }
    }
  }
  return runs;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Placed {
  word: string;
  clue: string;
  row: number;
  col: number;
  dir: number;
}

function buildOne(size: number, entries: WordEntry[]): { grid: Grid; placed: Placed[] } | null {
  const words = shuffle(entries.filter((e) => e.answer.length >= 2 && e.answer.length <= size));
  if (words.length === 0) return null;
  words.sort((a, b) => b.answer.length - a.answer.length);
  const grid = emptyGrid(size);
  const placed: Placed[] = [];
  const first = words[0];
  const row = Math.floor(size / 2);
  const col = Math.max(0, Math.floor((size - first.answer.length) / 2));
  place(grid, first.answer, row, col, ACROSS);
  placed.push({ word: first.answer, clue: first.clue, row, col, dir: ACROSS });
  let remaining = words.slice(1);
  for (let pass = 0; pass < 60; pass++) {
    if (placed.length >= entries.length) break;
    let best: { score: number; r: number; c: number; d: number; entry: WordEntry } | null = null;
    for (const entry of shuffle(remaining).slice(0, 40)) {
      const cands: { score: number; r: number; c: number; d: number }[] = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          for (const d of [ACROSS, DOWN]) {
            const x = canPlace(grid, entry.answer, r, c, d);
            if (x >= 1) cands.push({ score: x, r, c, d });
          }
        }
      }
      if (cands.length > 0) {
        cands.sort((a, b) => b.score - a.score);
        const top = cands[0];
        if (!best || top.score > best.score) best = { ...top, entry };
      }
    }
    if (!best) break;
    place(grid, best.entry.answer, best.r, best.c, best.d);
    placed.push({ word: best.entry.answer, clue: best.entry.clue, row: best.r, col: best.c, dir: best.d });
    remaining = remaining.filter((e) => e.answer !== best!.entry.answer);
  }
  if (!validatePlaced(grid, placed)) return null;
  return { grid, placed };
}

/** Controlli di una griglia costruita: ogni riga di lettere deve essere una
 *  parola inserita, e ogni parola inserita deve iniziare una riga. Gli
 *  stessi controlli valgono per la griglia del creatore e per quella
 *  ricostruita dalle posizioni di un link. */
function validatePlaced(grid: Grid, placed: Placed[]): boolean {
  const size = grid.length;
  const placedWords = new Set(placed.map((p) => p.word));
  for (const run of allRuns(grid)) {
    if (!placedWords.has(run.word)) return false;
  }
  for (const p of placed) {
    const dr = p.dir === ACROSS ? 0 : 1;
    const dc = p.dir === ACROSS ? 1 : 0;
    const starts =
      p.dir === ACROSS
        ? (p.col === 0 || grid[p.row][p.col - 1] === null) && p.col + 1 < size && grid[p.row][p.col + 1] !== null
        : (p.row === 0 || grid[p.row - 1][p.col] === null) && p.row + 1 < size && grid[p.row + 1][p.col] !== null;
    if (!starts) return false;
    let run = '';
    let rr = p.row;
    let cc = p.col;
    while (rr >= 0 && rr < size && cc >= 0 && cc < size && grid[rr][cc] !== null) {
      run += grid[rr][cc];
      rr += dr;
      cc += dc;
    }
    if (run !== p.word) return false;
  }
  if (placed.length < 3) return false;
  return true;
}

function numberGrid(grid: Grid, placed: Placed[]): { gridRows: string[]; entries: PuzzleWord[] } {
  const n = grid.length;
  const numbers = new Map<string, number>();
  let num = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === null) continue;
      const startsAcross = (c === 0 || grid[r][c - 1] === null) && c + 1 < n && grid[r][c + 1] !== null;
      const startsDown = (r === 0 || grid[r - 1][c] === null) && r + 1 < n && grid[r + 1][c] !== null;
      if (startsAcross || startsDown) {
        num += 1;
        numbers.set(`${r},${c}`, num);
      }
    }
  }
  const entries: PuzzleWord[] = placed.map((p) => ({
    number: numbers.get(`${p.row},${p.col}`) ?? 0,
    direction: p.dir === ACROSS ? 'across' : 'down',
    row: p.row,
    col: p.col,
    answer: p.word,
    clue: p.clue || p.word,
  }));
  entries.sort((a, b) => a.number - b.number || (a.direction === 'across' ? -1 : 1));
  const gridRows = grid.map((row) => row.map((ch) => ch ?? '#').join(''));
  return { gridRows, entries };
}

function wordCountAt(grid: Grid, placed: Placed[], r: number, c: number): number {
  let count = 0;
  for (const p of placed) {
    const dr = p.dir === ACROSS ? 0 : 1;
    const dc = p.dir === ACROSS ? 1 : 0;
    for (let i = 0; i < p.word.length; i++) {
      if (p.row + dr * i === r && p.col + dc * i === c) count += 1;
    }
  }
  return count;
}

/** Pick one grid cell per hidden-word letter, preferring single-word cells. */
function pickHiddenCells(
  grid: Grid,
  placed: Placed[],
  hidden: string,
): { hiddenCells: BuildResult['hiddenCells']; hiddenMissing: string[] } {
  const hiddenCells: BuildResult['hiddenCells'] = [];
  const hiddenMissing: string[] = [];
  const used = new Set<string>();
  let last: { row: number; col: number } | null = null;
  for (let i = 0; i < hidden.length; i++) {
    const letter = hidden[i];
    const cands: { row: number; col: number; single: boolean; dist: number }[] = [];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid.length; c++) {
        if (grid[r][c] !== letter || used.has(`${r},${c}`)) continue;
        const dist = last ? Math.abs(r - last.row) + Math.abs(c - last.col) : 0;
        cands.push({ row: r, col: c, single: wordCountAt(grid, placed, r, c) === 1, dist });
      }
    }
    if (cands.length === 0) {
      hiddenMissing.push(letter);
      continue;
    }
    cands.sort((a, b) => (a.single === b.single ? b.dist - a.dist : a.single ? -1 : 1));
    const pick = cands[0];
    used.add(`${pick.row},${pick.col}`);
    hiddenCells.push({ row: pick.row, col: pick.col, letter, index: i + 1 });
    last = pick;
  }
  return { hiddenCells, hiddenMissing };
}

export function buildPuzzle(
  entries: WordEntry[],
  size: number,
  hiddenRaw: string,
): BuildResult | null {
  let result: { grid: Grid; placed: Placed[] } | null = null;
  for (let attempt = 0; attempt < 12 && !result; attempt++) {
    result = buildOne(size, entries);
  }
  if (!result) return null;
  return finishBuild(result.grid, result.placed, entries, size, hiddenRaw);
}

/** Da una griglia valida al risultato: numeri, parole non inserite, parola
 *  nascosta. Lo stesso per il creatore e per la ricostruzione da un link. */
function finishBuild(
  grid: Grid,
  placed: Placed[],
  entries: WordEntry[],
  size: number,
  hiddenRaw: string,
): BuildResult {
  const { gridRows, entries: puzzleWords } = numberGrid(grid, placed);
  const placedSet = new Set(placed.map((p) => p.word));
  const unplaced = entries.filter((e) => !placedSet.has(e.answer));
  const hidden = normalizeAnswer(hiddenRaw).slice(0, 20);
  const { hiddenCells, hiddenMissing } = hidden
    ? pickHiddenCells(grid, placed, hidden)
    : { hiddenCells: [], hiddenMissing: [] as string[] };
  const id = `crea-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
  return {
    puzzle: {
      id,
      level: size <= 11 ? 'facile' : size <= 15 ? 'medio' : 'difficile',
      size,
      grid: gridRows,
      words: puzzleWords,
    },
    unplaced,
    hiddenCells,
    hiddenMissing,
  };
}

/** Una parola con la posizione esatta nella griglia: quella vista da chi
 *  ha creato il cruciverba. dir: 0 orizzontale, 1 verticale. */
export interface PositionedWordEntry extends WordEntry {
  row: number;
  col: number;
  dir: number;
}

/**
 * Ricostruisce un cruciverba dalle posizioni esatte delle parole, senza
 * rimescolare nulla: la griglia è identica a quella del creatore, con gli
 * stessi numeri e la stessa parola nascosta. Null se le posizioni non
 * combaciano (lettere diverse sugli incroci, parole fuori griglia, righe
 * non volute) o se le parole sono troppe poche.
 */
export function buildPuzzleFromPositions(
  entries: PositionedWordEntry[],
  size: number,
  hiddenRaw: string,
): BuildResult | null {
  if (entries.length < 2 || entries.length > 30) return null;
  if (new Set(entries.map((e) => e.answer)).size !== entries.length) return null;
  const grid = emptyGrid(size);
  const placed: Placed[] = [];
  for (const e of entries) {
    if (e.dir !== ACROSS && e.dir !== DOWN) return null;
    if (!Number.isInteger(e.row) || !Number.isInteger(e.col)) return null;
    if (e.row < 0 || e.col < 0 || e.row >= size || e.col >= size) return null;
    const dr = e.dir === ACROSS ? 0 : 1;
    const dc = e.dir === ACROSS ? 1 : 0;
    if (e.row + dr * (e.answer.length - 1) >= size) return null;
    if (e.col + dc * (e.answer.length - 1) >= size) return null;
    for (let i = 0; i < e.answer.length; i++) {
      const r = e.row + dr * i;
      const c = e.col + dc * i;
      const cell = grid[r][c];
      if (cell !== null && cell !== e.answer[i]) return null;
      grid[r][c] = e.answer[i];
    }
    placed.push({ word: e.answer, clue: e.clue, row: e.row, col: e.col, dir: e.dir });
  }
  if (!validatePlaced(grid, placed)) return null;
  return finishBuild(grid, placed, entries, size, hiddenRaw);
}
