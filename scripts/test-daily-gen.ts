// Test temporaneo: verifica che i puzzle del giorno siano nuovi ogni
// giorno e che ogni griglia generata sia valida. Da cancellare dopo l'uso.
// Eseguire con: npx tsx scripts/test-daily-gen.ts
import type { Puzzle } from '../src/data/puzzles';
import {
  addDays,
  dateStr,
  englishPuzzleFor,
  kidsPuzzleFor,
  liberoPuzzleFor,
  puzzleFor,
  seniorPuzzleFor,
  type Level,
} from '../src/lib/dailyPuzzle';
import { KIDS_WORDS, type KidsThemeId } from '../src/data/kidsPuzzles';

const LEVELS: Level[] = ['facile', 'medio', 'difficile'];
const START = new Date(2026, 11, 6); // 6 dicembre 2026
const DAYS = 60;

interface Check {
  name: string;
  distinct: number;
  fallbacks: number;
  invalid: string[];
  avgMs: number;
  sampleWords: number;
}

function runsOf(grid: string[]): { word: string; row: number; col: number; dir: 'across' | 'down' }[] {
  const n = grid.length;
  const runs: { word: string; row: number; col: number; dir: 'across' | 'down' }[] = [];
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (grid[r][c] !== '#') {
        const start = c;
        while (c < n && grid[r][c] !== '#') c++;
        if (c - start >= 2) runs.push({ word: grid[r].slice(start, c), row: r, col: start, dir: 'across' });
      } else c++;
    }
  }
  for (let c = 0; c < n; c++) {
    let r = 0;
    while (r < n) {
      if (grid[r][c] !== '#') {
        const start = r;
        while (r < n && grid[r][c] !== '#') r++;
        if (r - start >= 2) {
          let word = '';
          for (let i = start; i < r; i++) word += grid[i][c];
          runs.push({ word, row: start, col: c, dir: 'down' });
        }
      } else r++;
    }
  }
  return runs;
}

/** Controlla una griglia in modo indipendente dal generatore. */
function validate(p: Puzzle): string[] {
  const errors: string[] = [];
  const n = p.size;
  if (p.grid.length !== n) errors.push(`grid ha ${p.grid.length} righe, attese ${n}`);
  for (const row of p.grid) {
    if (row.length !== n) errors.push(`riga lunga ${row.length}, attesa ${n}`);
    if (/[^A-Z#]/.test(row)) errors.push(`caratteri non validi in "${row}"`);
  }
  const answers = p.words.map((w) => w.answer);
  if (new Set(answers).size !== answers.length) errors.push('risposte duplicate');
  // Ogni sequenza della griglia deve essere una parola piazzata.
  const runs = runsOf(p.grid);
  const runKeys = new Set(runs.map((r) => `${r.word}@${r.row},${r.col},${r.dir}`));
  for (const run of runs) {
    const match = p.words.find(
      (w) => w.answer === run.word && w.row === run.row && w.col === run.col && w.direction === run.dir,
    );
    if (!match) errors.push(`sequenza ${run.word} (${run.row},${run.col} ${run.dir}) non è una parola`);
  }
  // Ogni parola piazzata deve stare nella griglia e avere il numero giusto.
  const numbers = new Map<string, number>();
  let num = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (p.grid[r][c] === '#') continue;
      const sa = (c === 0 || p.grid[r][c - 1] === '#') && c + 1 < n && p.grid[r][c + 1] !== '#';
      const sd = (r === 0 || p.grid[r - 1][c] === '#') && r + 1 < n && p.grid[r + 1][c] !== '#';
      if (sa || sd) numbers.set(`${r},${c}`, ++num);
    }
  }
  for (const w of p.words) {
    let spelled = '';
    for (let i = 0; i < w.answer.length; i++) {
      const r = w.row + (w.direction === 'down' ? i : 0);
      const c = w.col + (w.direction === 'across' ? i : 0);
      if (r >= n || c >= n) { spelled = '?'; break; }
      spelled += p.grid[r][c];
    }
    if (spelled !== w.answer) errors.push(`parola ${w.answer} non è nella griglia (trovato ${spelled})`);
    if (numbers.get(`${w.row},${w.col}`) !== w.number) {
      errors.push(`numero sbagliato per ${w.answer}: ${w.number} invece di ${numbers.get(`${w.row},${w.col}`)}`);
    }
    if (!w.clue || w.clue.trim().length === 0) errors.push(`definizione vuota per ${w.answer}`);
  }
  if (runKeys.size !== p.words.length) {
    errors.push(`sequenze ${runKeys.size} diverse dalle parole ${p.words.length}`);
  }
  return errors;
}

function runCheck(name: string, make: (date: Date) => Puzzle): Check {
  const seen = new Set<string>();
  let fallbacks = 0;
  const invalid: string[] = [];
  let totalMs = 0;
  let sampleWords = 0;
  let first: Puzzle | null = null;
  for (let i = 0; i < DAYS; i++) {
    const date = addDays(START, i);
    const t0 = Date.now();
    const p = make(date);
    totalMs += Date.now() - t0;
    if (i === 0) first = p;
    // Un id senza data = riserva (schema fisso).
    if (!p.id.includes(dateStr(date))) fallbacks++;
    seen.add(p.grid.join('|'));
    if (i === 0) sampleWords = p.words.length;
    const errs = validate(p);
    if (errs.length > 0) invalid.push(`${dateStr(date)}: ${errs.slice(0, 3).join('; ')}`);
  }
  // Determinismo: la stessa data dà lo stesso schema.
  const a = make(START);
  const b = make(START);
  if (a.grid.join('|') !== b.grid.join('|')) invalid.push('NON DETERMINISTICO per la stessa data');
  return { name, distinct: seen.size, fallbacks, invalid, avgMs: totalMs / DAYS, sampleWords };
}

const results: Check[] = [];
for (const level of LEVELS) {
  results.push(runCheck(`cruciverba ${level}`, (d) => puzzleFor(level, d)));
}
for (const level of LEVELS) {
  results.push(runCheck(`anziani ${level}`, (d) => seniorPuzzleFor(level, d)));
}
for (const level of LEVELS) {
  results.push(runCheck(`libero ${level}`, (d) => liberoPuzzleFor(level, d)));
}
for (const level of LEVELS) {
  results.push(runCheck(`inglese ${level}`, (d) => englishPuzzleFor(level, d)));
}
for (const theme of Object.keys(KIDS_WORDS) as KidsThemeId[]) {
  results.push(runCheck(`bambini ${theme}`, (d) => kidsPuzzleFor(theme, d)));
}

// Controllo emoji: ogni definizione dei bambini deve iniziare con un'emoji.
const emojiRe = /^\p{Extended_Pictographic}/u;
let emojiBad = 0;
for (const theme of Object.keys(KIDS_WORDS) as KidsThemeId[]) {
  for (let i = 0; i < 5; i++) {
    const p = kidsPuzzleFor(theme, addDays(START, i));
    for (const w of p.words) {
      if (!emojiRe.test(w.clue)) emojiBad++;
    }
  }
}

console.log(`\n60 giorni dal ${dateStr(START)} — schemi distinti / 60, riserve, errori, ms medi`);
console.log('='.repeat(78));
for (const r of results) {
  const status = r.invalid.length === 0 ? 'OK' : 'ERRORI';
  console.log(
    `${r.name.padEnd(22)} distinti ${String(r.distinct).padStart(2)}/60  riserve ${String(r.fallbacks).padStart(2)}  parole ${String(r.sampleWords).padStart(2)}  ${r.avgMs.toFixed(1)} ms  ${status}`,
  );
  for (const e of r.invalid.slice(0, 3)) console.log(`   -> ${e}`);
}
console.log(`\nDefinizioni bambini senza emoji (su 15 schemi): ${emojiBad}`);
const bad = results.filter((r) => r.invalid.length > 0);
if (bad.length > 0) {
  console.log('\nFALLITO: errori di convalida');
  process.exit(1);
}
console.log('\nTUTTE LE GRIGLIE VALIDE');
