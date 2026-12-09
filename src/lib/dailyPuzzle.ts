import { PUZZLES, type Puzzle } from '../data/puzzles';
import { DAILY_WORDS, type DailyWord } from '../data/dailyWords';
import { KIDS_PUZZLES, type KidsPuzzle, type KidsThemeId } from '../data/kidsPuzzles';
import { KIDS_PUZZLE_POOL } from '../data/kidsPuzzlePool';
import { SENIOR_PUZZLES } from '../data/seniorPuzzles';
import { ENGLISH_PUZZLES, ENGLISH_WORDS } from '../data/englishPuzzles';
import { LIBERO_PUZZLES } from '../data/liberoPuzzles';
import { generateCrossword } from './crosswordGenerator';

export type Level = 'facile' | 'medio' | 'difficile';

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

/** Data locale in formato YYYY-MM-DD. */
export function dateStr(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

interface LevelConfig {
  minLen: number;
  maxLen: number;
  size: number;
  target: number;
}

/** Il cruciverba del giorno: parole corte e medie per Facile, più lunghe
 *  per Difficile, con griglia e bersaglio che crescono con il livello.
 *  I bersagli sono quelli che il generatore riesce a piazzare con queste
 *  fasce: 26 parole di 7+ lettere non entrano in una griglia 13x13 (le
 *  19-23 parole degli schemi fissi usavano anche parole corte di 3-4
 *  lettere come collante); con parole lunghe lo schema ha meno parole
 *  ma la griglia è piena lo stesso. */
const MAIN_CONFIG: Record<Level, LevelConfig> = {
  facile: { minLen: 3, maxLen: 6, size: 9, target: 12 },
  medio: { minLen: 5, maxLen: 9, size: 11, target: 14 },
  difficile: { minLen: 7, maxLen: 13, size: 13, target: 12 },
};

/** Anziani: parole corte e familiari, come gli schemi fissi di prima
 *  (9, 12 e 17 parole). */
const SENIOR_CONFIG: Record<Level, LevelConfig> = {
  facile: { minLen: 3, maxLen: 6, size: 9, target: 9 },
  medio: { minLen: 4, maxLen: 8, size: 11, target: 12 },
  difficile: { minLen: 5, maxLen: 9, size: 13, target: 17 },
};

/** Schema libero: le stesse fasce del cruciverba del giorno, con i
 *  bersagli che il generatore riesce a piazzare (10, 14 e 12 parole).
 *  La griglia resta libera perché il generatore piazza le parole senza
 *  simmetria. */
const LIBERO_CONFIG: Record<Level, LevelConfig> = {
  facile: { minLen: 3, maxLen: 6, size: 9, target: 10 },
  medio: { minLen: 5, maxLen: 9, size: 11, target: 14 },
  difficile: { minLen: 7, maxLen: 13, size: 13, target: 12 },
};

/** Inglese: la lista inglese è piccola (30 parole, 3-7 lettere), quindi
 *  le fasce sono quelle della lista e i bersagli sono i conteggi degli
 *  schemi fissi di prima (9, 13 e 16 parole). */
const ENGLISH_CONFIG: Record<Level, LevelConfig> = {
  facile: { minLen: 3, maxLen: 7, size: 9, target: 9 },
  medio: { minLen: 3, maxLen: 7, size: 11, target: 13 },
  difficile: { minLen: 3, maxLen: 7, size: 13, target: 16 },
};

function filterByLength(words: DailyWord[], cfg: LevelConfig): DailyWord[] {
  return words.filter((w) => w.answer.length >= cfg.minLen && w.answer.length <= cfg.maxLen);
}

function fallbackPuzzle(list: Puzzle[], level: Level, date: Date): Puzzle {
  const filtered = list.filter((p) => p.level === level);
  const start = new Date(date.getFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start.getTime()) / 86400000);
  return filtered[((doy % filtered.length) + filtered.length) % filtered.length];
}

/** Il cruciverba del giorno per un livello e una data: generato al momento
 *  dal dizionario con la data come seme, così ogni giorno lo schema è
 *  nuovo e uguale per tutti. Se la generazione non riesce, si usa lo
 *  schema fisso di quel livello e giorno come riserva. */
export function puzzleFor(level: Level, date: Date): Puzzle {
  const cfg = MAIN_CONFIG[level];
  const id = `cruciverba-${level}-${dateStr(date)}`;
  const generated = generateCrossword(
    filterByLength(DAILY_WORDS, cfg),
    cfg.size,
    cfg.target,
    `${dateStr(date)}:${level}`,
    id,
    level,
    { maxAttempts: 16 },
  );
  return generated ?? fallbackPuzzle(PUZZLES, level, date);
}

/** Lo schema per anziani del giorno: parole corte e familiari, caratteri
 *  grandi come prima, generato al momento dal dizionario. */
export function seniorPuzzleFor(level: Level, date: Date): Puzzle {
  const cfg = SENIOR_CONFIG[level];
  const id = `anziani-${level}-${dateStr(date)}`;
  const generated = generateCrossword(
    filterByLength(DAILY_WORDS, cfg),
    cfg.size,
    cfg.target,
    `${dateStr(date)}:anziani:${level}`,
    id,
    level,
    { maxAttempts: 16 },
  );
  return generated ?? fallbackPuzzle(SENIOR_PUZZLES, level, date);
}

/** Lo schema libero del giorno: generato al momento dal dizionario, con
 *  la griglia libera di sempre. */
export function liberoPuzzleFor(level: Level, date: Date): Puzzle {
  const cfg = LIBERO_CONFIG[level];
  const id = `libero-${level}-${dateStr(date)}`;
  const generated = generateCrossword(
    filterByLength(DAILY_WORDS, cfg),
    cfg.size,
    cfg.target,
    `${dateStr(date)}:libero:${level}`,
    id,
    level,
    { maxAttempts: 24 },
  );
  return generated ?? fallbackPuzzle(LIBERO_PUZZLES, level, date);
}

/** Lo schema inglese del giorno: definizioni in italiano, risposte in
 *  inglese, generato al momento dalla lista inglese. La lista è piccola,
 *  quindi alcuni giorni lo schema può ripetersi: in quel caso la riserva
 *  è lo schema fisso di quel livello e giorno. */
export function englishPuzzleFor(level: Level, date: Date): Puzzle {
  const cfg = ENGLISH_CONFIG[level];
  const id = `inglese-${level}-${dateStr(date)}`;
  const generated = generateCrossword(
    filterByLength(ENGLISH_WORDS, cfg),
    cfg.size,
    cfg.target,
    `${dateStr(date)}:inglese:${level}`,
    id,
    level,
  );
  return generated ?? fallbackPuzzle(ENGLISH_PUZZLES, level, date);
}

/** Lo schema per bambini del giorno per un tema: uno dei 60 schemi
 *  distinti del pool, in rotazione con il giorno dell'anno. La lista di
 *  parole per tema è piccola (12-22 parole), quindi la generazione al
 *  momento tornava sugli stessi schemi (circa 50 distinti in 60 giorni):
 *  con il pool pre-generato lo schema è nuovo ogni giorno e non si
 *  ripete per 60 giorni. L'id ha la data, così ogni giorno si ricomincia
 *  da capo anche se lo schema torna dopo 60 giorni. */
export function kidsPuzzleFor(theme: KidsThemeId, date: Date): KidsPuzzle {
  const pool = KIDS_PUZZLE_POOL[theme] ?? [];
  if (pool.length > 0) {
    // Giorni dall'epoca (non giorno dell'anno): il giorno dell'anno si
    // azzera a Capodanno e farebbe ripetere gli schemi di fine dicembre
    // a inizio gennaio.
    const epochDay = Math.floor(date.getTime() / 86400000);
    const chosen = pool[((epochDay % pool.length) + pool.length) % pool.length];
    return { ...chosen, id: `bambini-${theme}-${dateStr(date)}` };
  }
  const fallback = KIDS_PUZZLES.find((p) => p.id === `bambini-${theme}`) ?? KIDS_PUZZLES[0];
  return fallback;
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

/** Pulizia una tantum dei salvataggi lasciati dalla vecchia anteprima
 *  "Gioca domani", che scriveva lo schema di domani sotto la chiave del
 *  giorno vero (cg-<id>): un salvataggio per uno schema datato nel futuro
 *  può venire solo da quell'anteprima, perché uno schema vero si può
 *  giocare solo dal giorno della sua data in poi. Le partite di oggi e
 *  dell'archivio (date passate o di oggi) non vengono mai toccate. La
 *  funzione è idempotente e viene chiamata a ogni caricamento della
 *  pagina, ma scansiona lo storage solo la prima volta. */
let previewLeakCleaned = false;
export function cleanPreviewLeakSaves(): void {
  if (previewLeakCleaned) return;
  previewLeakCleaned = true;
  try {
    const today = dateStr(new Date());
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) keys.push(k);
    }
    for (const k of keys) {
      const m = /^cg-(?:cruciverba|anziani|libero|inglese|bambini)-[a-z]+-(\d{4}-\d{2}-\d{2})$/.exec(k);
      if (m && m[1] > today) localStorage.removeItem(k);
    }
  } catch {
    // storage unavailable; nothing to clean
  }
}
