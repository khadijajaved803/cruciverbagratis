// Genera il pool dei puzzle per bambini: 90 schemi distinti per tema,
// così ogni giorno lo schema è nuovo e non si ripete per 90 giorni.
// La lista di parole per tema è piccola (12-22 parole), quindi la
// generazione al momento tornava sugli stessi schemi (circa 50 distinti
// in 60 giorni): il pool pre-generato è la soluzione prevista.
// Eseguire con: npx tsx scripts/generate-kids-pool.ts
// (riscrive src/data/kidsPuzzlePool.ts)
import { writeFileSync } from 'node:fs';
import { KIDS_WORDS, type KidsPuzzle, type KidsThemeId } from '../src/data/kidsPuzzles';
import {
  buildCrossword,
  hashSeed,
  seededShuffle,
} from '../src/lib/crosswordGenerator';
import { mulberry32 } from '../src/lib/wordSearch';

const PER_THEME = 60;
const MIN_WORDS = 6;

function numberGrid(
  gridRows: string[],
  placed: { word: string; clue: string; row: number; col: number; dir: 0 | 1 }[],
): KidsPuzzle['words'] {
  const n = gridRows.length;
  const grid = gridRows.map((row) => row.split(''));
  const numbers = new Map<string, number>();
  let num = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === '#') continue;
      const sa = (c === 0 || grid[r][c - 1] === '#') && c + 1 < n && grid[r][c + 1] !== '#';
      const sd = (r === 0 || grid[r - 1][c] === '#') && r + 1 < n && grid[r + 1][c] !== '#';
      if (sa || sd) numbers.set(`${r},${c}`, ++num);
    }
  }
  const words = placed.map((p) => ({
    number: numbers.get(`${p.row},${p.col}`) ?? 0,
    direction: (p.dir === 0 ? 'across' : 'down') as 'across' | 'down',
    row: p.row,
    col: p.col,
    answer: p.word,
    clue: p.clue,
  }));
  words.sort((a, b) => a.number - b.number || (a.direction < b.direction ? -1 : 1));
  return words;
}

const pool: Record<KidsThemeId, KidsPuzzle[]> = { animali: [], cibo: [], scuola: [] };

for (const theme of Object.keys(KIDS_WORDS) as KidsThemeId[]) {
  const words = KIDS_WORDS[theme].words;
  const seen = new Set<string>();
  let seed = 0;
  let attempts = 0;
  while (pool[theme].length < PER_THEME && attempts < 5000) {
    attempts++;
    seed++;
    // La dimensione del sottoinsieme varia (9-13): con liste piccole, un
    // sottoinsieme diverso apre schemi che un sottoinsieme fisso non trova.
    const subsetSize = 9 + (seed % 5);
    const subset = seededShuffle(
      words,
      mulberry32(hashSeed(`pool:${theme}:${seed}:scelta`)),
    ).slice(0, subsetSize);
    const rng = mulberry32(hashSeed(`pool:${theme}:${seed}`));
    const built = buildCrossword(subset, 7, 7, rng, { randomFirst: true });
    if (built === null || built.placed.length < MIN_WORDS) continue;
    const key = built.grid.join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    const idx = pool[theme].length + 1;
    pool[theme].push({
      id: `bambini-${theme}-${idx}`,
      theme: KIDS_WORDS[theme].label,
      level: 'facile',
      size: 7,
      grid: built.grid,
      words: numberGrid(built.grid, built.placed),
    });
  }
  console.log(
    `${theme}: ${pool[theme].length} schemi distinti (${attempts} tentativi), ` +
      `parole per schema ${Math.min(...pool[theme].map((p) => p.words.length))}-${Math.max(...pool[theme].map((p) => p.words.length))}`,
  );
  if (pool[theme].length < PER_THEME) {
    console.error(`FALLITO: solo ${pool[theme].length} schemi per ${theme}`);
    process.exit(1);
  }
}

const header = `// Pool dei puzzle per bambini: 60 schemi distinti per tema, generati con
// scripts/generate-kids-pool.ts dal generatore di cruciverba (stessa logica
// del gioco del giorno). La pagina dei bambini ne prende uno al giorno in
// rotazione, così lo schema è nuovo ogni giorno e non si ripete per 60
// giorni. Le definizioni hanno tutte l'emoji illustrata. Per schemi sempre
// nuovi servono più parole per tema: la lista di Cibo ne ha solo 13 e i
// suoi schemi da 6 parole sono al massimo una settantina.
import type { KidsPuzzle } from './kidsPuzzles';

export const KIDS_PUZZLE_POOL: Record<string, KidsPuzzle[]> = `;
writeFileSync(
  'src/data/kidsPuzzlePool.ts',
  header + JSON.stringify(pool, null, 2) + ';\n',
  'utf-8',
);
console.log('scritto src/data/kidsPuzzlePool.ts');
