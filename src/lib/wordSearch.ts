// Word-search (crucipuzzle) generator: hides words in a letter grid in any of
// the 8 directions, then fills the remaining cells with random letters.

export interface GridCell {
  row: number;
  col: number;
}

export interface PlacedWord {
  word: string;
  cells: GridCell[];
}

export interface WordSearchPuzzle {
  grid: string[];
  placed: PlacedWord[];
  unplaced: string[];
}

const DIRS: [number, number][] = [
  [0, 1], // right
  [1, 0], // down
  [1, 1], // diagonal down-right
  [1, -1], // diagonal down-left
  [0, -1], // left (word reads right-to-left)
  [-1, 0], // up
  [-1, -1], // diagonal up-left
  [-1, 1], // diagonal up-right
];

// Letters weighted toward common Italian letters, so the filler looks natural.
const FILLER = 'AAAAAAAAAAAEEEEEEEEEEIIIIIIIIOOOOOOUUUUUUUCCCDDDLLLMMMNNNPPPRRRSSSTTTBBFFGGVVZZ';

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function tryPlace(
  grid: (string | null)[][],
  size: number,
  word: string,
  rng: () => number,
): GridCell[] | null {
  for (let attempt = 0; attempt < 200; attempt++) {
    const [dr, dc] = DIRS[Math.floor(rng() * DIRS.length)];
    const r0 = Math.floor(rng() * size);
    const c0 = Math.floor(rng() * size);
    const r1 = r0 + dr * (word.length - 1);
    const c1 = c0 + dc * (word.length - 1);
    if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
    const cells: GridCell[] = [];
    let ok = true;
    for (let i = 0; i < word.length; i++) {
      const r = r0 + dr * i;
      const c = c0 + dc * i;
      const existing = grid[r][c];
      if (existing !== null && existing !== word[i]) {
        ok = false;
        break;
      }
      cells.push({ row: r, col: c });
    }
    if (!ok) continue;
    return cells;
  }
  return null;
}

export function buildWordSearch(words: string[], size: number, seed: number): WordSearchPuzzle {
  const rng = mulberry32(seed);
  const grid: (string | null)[][] = Array.from({ length: size }, () =>
    Array<string | null>(size).fill(null),
  );
  const placed: PlacedWord[] = [];
  const unplaced: string[] = [];
  for (const word of shuffle(words, rng)) {
    if (word.length > size) {
      unplaced.push(word);
      continue;
    }
    const cells = tryPlace(grid, size, word, rng);
    if (!cells) {
      unplaced.push(word);
      continue;
    }
    cells.forEach((cell, i) => {
      grid[cell.row][cell.col] = word[i];
    });
    placed.push({ word, cells });
  }
  const filled: string[] = grid.map((row) =>
    row.map((ch) => ch ?? FILLER[Math.floor(rng() * FILLER.length)]).join(''),
  );
  return { grid: filled, placed, unplaced };
}

/** Cells on the straight line from a to b (row, column or diagonal), or null. */
export function lineCells(a: GridCell, b: GridCell): GridCell[] | null {
  const dr = b.row - a.row;
  const dc = b.col - a.col;
  if (dr === 0 && dc === 0) return [a];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const sr = dr === 0 ? 0 : dr / Math.abs(dr);
  const sc = dc === 0 ? 0 : dc / Math.abs(dc);
  const cells: GridCell[] = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({ row: a.row + sr * i, col: a.col + sc * i });
  }
  return cells;
}
