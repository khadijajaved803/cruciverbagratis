import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Check,
  Delete,
  Eraser,
  Eye,
  Lightbulb,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { Puzzle, PuzzleWord } from '../data/puzzles';
import { addPoints, getPoints } from '../lib/points';
import { cleanPreviewLeakSaves, type Level } from '../lib/dailyPuzzle';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

type Dir = 'across' | 'down';
type Cell = { row: number; col: number };

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ACCENTED = ['À', 'È', 'É', 'Ì', 'Ò', 'Ù'];

function stripAccents(ch: string): string {
  return ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// La data in formato YYYY-MM-DD, in ora LOCALE. Prima usava toISOString
// (UTC): per chi è avanti rispetto all'UTC (Italia +1/+2, Pakistan +5) la
// data UTC è ancora il giorno prima tra la mezzanotte locale e la
// mezzanotte UTC, e così il cruciverba del giorno nuovo non assegnava
// punti (awarded era già impostato su quella data UTC il giorno prima).
// Ora la data è locale, come per tutti gli altri giochi e come per il
// puzzle stesso (puzzleFor usa la data locale).
function dayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

// Punti base per livello: crescono con la difficoltà. Il bonus di tempo
// (fino a 50) è uguale per tutti, così i massimi sono Facile 150, Medio
// 200, Difficile 250.
const LEVEL_BASE_POINTS: Record<Level, number> = {
  facile: 100,
  medio: 150,
  difficile: 200,
};

function isYesterday(last: string, today: string): boolean {
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return dayKey(d) === last;
}

interface CrosswordGameProps {
  puzzle: Puzzle;
  dateLabel: string;
  puzzleDate: Date;
  onPlayTomorrow: () => void;
  /** When false, completing this puzzle does not touch the daily streak. */
  trackStreak?: boolean;
  /** True when this is a past-day (archive) game: the completion panel says
   *  plainly that it awards no points. */
  isArchive?: boolean;
  /** True when this is the "Gioca domani" preview of tomorrow's puzzle:
   *  progress is saved under a preview-only key (cg-preview-<id>) that the
   *  real day's game never reads, so nothing done in the preview leaks
   *  into tomorrow's game. */
  isPreview?: boolean;
  /** Label for the button shown after completion. Defaults to "Gioca domani". */
  nextLabel?: string;
  /** Cells of a hidden word: a small circled number is drawn on each. */
  hiddenCells?: { row: number; col: number; index: number }[];
  /** Larger letters and clues, for the seniors page. */
  largeText?: boolean;
  /** Livello del cruciverba (facile, medio, difficile): i punti base
   *  crescono con la difficoltà. Vale solo per il cruciverba del giorno
   *  (trackStreak). */
  level?: Level;
  /** Three-section layout: game in the first column, Orizzontali in the
   *  second and Verticali in the third, each in its own panel. */
  threeColumn?: boolean;
}

export const CrosswordGame: React.FC<CrosswordGameProps> = ({
  puzzle,
  dateLabel,
  puzzleDate,
  onPlayTomorrow,
  trackStreak = true,
  isArchive = false,
  isPreview = false,
  nextLabel,
  hiddenCells,
  largeText = false,
  level = 'medio',
  threeColumn = false,
}) => {
  const size = puzzle.size;
  const [letters, setLetters] = useState<Record<string, string>>({});
  const [wrong, setWrong] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Cell & { dir: Dir }>({ row: 0, col: 0, dir: 'across' });
  const [elapsed, setElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  // Se il giocatore ha usato un aiuto (Suggerimento, Rivela, Rivela tutto)
  // in questo tentativo, la partita non assegna punti: i punti si
  // guadagnano solo risolvendo di persona. Il valore si salva con la
  // partita, così chiudere e riaprire un cruciverba rivelato non assegna
  // punti. Solo "Ricomincia" azzera tutto e apre un nuovo tentativo.
  const [usedHelp, setUsedHelp] = useState(false);
  // Perché la partita completata non ha assegnato punti: 'help' = aiuto
  // usato, 'precompleted' = era già completa quando è stata aperta,
  // 'already' = punti già assegnati oggi. Null quando i punti sono stati
  // assegnati.
  const [noPointsReason, setNoPointsReason] = useState<'help' | 'precompleted' | 'already' | null>(null);
  // Vero se il cruciverba era già completo quando è stato caricato dal
  // salvataggio: in quel caso l'apertura non assegna punti, perché il
  // premio, se dovuto, è stato dato al momento del completamento dal vivo.
  // Di regola un salvataggio completo viene scartato al caricamento (vedi
  // l'effetto di caricamento: griglia vuota, rigiocabile senza punti), così
  // questo controllo è una rete di sicurezza e non dovrebbe più scattare
  // da un caricamento; resta per ogni griglia completa che dovesse
  // comunque arrivare fin qui. L'anteprima "Gioca domani" non può causare
  // questo caso: salva sotto una chiave solo-anteprima che la partita del
  // giorno vero non legge mai.
  const completeAtLoadRef = useRef(false);
  const [mobileTab, setMobileTab] = useState<Dir>('across');
  const startedAtRef = useRef<number>(Date.now());
  const gridRef = useRef<HTMLDivElement>(null);

  // L'anteprima "Gioca domani" salva sotto una chiave solo-anteprima
  // (cg-preview-<id>): la partita del giorno vero non la legge mai, così
  // quello che si fa nell'anteprima non compare mai nel gioco di domani.
  // La partita di oggi e quelle dell'archivio usano la chiave normale
  // (cg-<id>) e si ripristinano come prima.
  const storageKey = isPreview ? `cg-preview-${puzzle.id}` : `cg-${puzzle.id}`;

  const cellNumber = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of puzzle.words) {
      map.set(`${w.row},${w.col}`, w.number);
    }
    return map;
  }, [puzzle]);

  const answerAt = useCallback(
    (r: number, c: number): string | null => {
      if (r < 0 || c < 0 || r >= size || c >= size) return null;
      const ch = puzzle.grid[r][c];
      return ch === '#' ? null : ch;
    },
    [puzzle, size],
  );

  const wordFor = useCallback(
    (cell: Cell, dir: Dir): PuzzleWord | undefined => {
      return puzzle.words.find((w) => {
        if (w.direction !== dir) return false;
        if (dir === 'across') {
          return w.row === cell.row && cell.col >= w.col && cell.col < w.col + w.answer.length;
        }
        return w.col === cell.col && cell.row >= w.row && cell.row < w.row + w.answer.length;
      });
    },
    [puzzle],
  );

  const currentWord = useMemo(
    () => wordFor(selected, selected.dir),
    [wordFor, selected],
  );

  // Load saved progress for this puzzle; reset when the puzzle changes.
  useEffect(() => {
    // Rimuove i salvataggi lasciati dalla vecchia anteprima "Gioca domani"
    // (schemi datati nel futuro sotto la chiave del giorno vero); agisce
    // solo la prima volta per caricamento di pagina.
    cleanPreviewLeakSaves();
    startedAtRef.current = Date.now();
    setCompleted(false);
    setPointsEarned(null);
    setNoPointsReason(null);
    setUsedHelp(false);
    completeAtLoadRef.current = false;
    setWrong(new Set());
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as {
          letters: Record<string, string>;
          elapsed: number;
          usedHelp?: boolean;
          savedAt?: number;
        };
        // Difesa in più oltre alla chiave separata dell'anteprima: uno
        // schema vero si può giocare solo dal giorno della sua data in
        // poi, quindi un salvataggio scritto prima di quella data può
        // venire solo da un'anteprima e va ignorato (griglia vuota).
        // Non vale per l'anteprima stessa, che si gioca sempre prima
        // della data dello schema.
        const savedDay =
          typeof saved.savedAt === 'number' ? dayKey(new Date(saved.savedAt)) : null;
        const leaked = !isPreview && savedDay !== null && savedDay < dayKey(puzzleDate);
        const savedLetters = leaked ? {} : (saved.letters ?? {});
        const savedElapsed = leaked ? 0 : (saved.elapsed ?? 0);
        // Se il salvataggio è già completo (tutte le lettere giuste, scritte
        // o rivelate), quando si torna alla pagina NON si mostra lo schema
        // pieno: si scarta il salvataggio e si ricomincia da una griglia
        // vuota. La partita si può rigiocare, ma non assegna punti (la
        // dedupe di addPoints — awarded[gioco] === data — copre la
        // rivincita). Un salvataggio incompleto si ripristina come prima.
        const wasComplete =
          puzzle.words.length > 0 &&
          puzzle.words.every((w) => {
            for (let i = 0; i < w.answer.length; i++) {
              const r = w.direction === 'across' ? w.row : w.row + i;
              const c = w.direction === 'across' ? w.col + i : w.col;
              if (savedLetters[`${r},${c}`] !== w.answer[i]) return false;
            }
            return true;
          });
        if (wasComplete) {
          try {
            localStorage.removeItem(storageKey);
          } catch {
            // storage unavailable; la griglia resta vuota comunque
          }
          setLetters({});
          setElapsed(0);
          startedAtRef.current = Date.now();
          setUsedHelp(false);
          completeAtLoadRef.current = false;
        } else {
          setLetters(savedLetters);
          setElapsed(savedElapsed);
          startedAtRef.current = Date.now() - savedElapsed * 1000;
          setUsedHelp(!leaked && saved.usedHelp === true);
          // Rete di sicurezza (vedi completeAtLoadRef): qui il salvataggio
          // non è completo, quindi resta falso.
          completeAtLoadRef.current = false;
        }
      } else {
        setLetters({});
        setElapsed(0);
      }
    } catch {
      setLetters({});
      setElapsed(0);
    }
    // Select the first cell of the first word.
    const first = puzzle.words[0];
    if (first) {
      setSelected({ row: first.row, col: first.col, dir: first.direction });
    }
    try {
      const s = JSON.parse(localStorage.getItem('cg-streak') ?? 'null') as
        | { count: number; last: string }
        | null;
      setStreak(s?.count ?? 0);
    } catch {
      setStreak(0);
    }
  }, [puzzle, puzzleDate, storageKey, isPreview]);

  // Timer.
  useEffect(() => {
    if (completed) return;
    const t = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => clearInterval(t);
  }, [completed]);

  // Save progress (lettere, tempo e se è stato usato un aiuto: serve a non
  // assegnare punti a un cruciverba rivelato e poi riaperto).
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ letters, elapsed, usedHelp, savedAt: Date.now() }),
      );
    } catch {
      // storage unavailable; the game still works for the session
    }
  }, [letters, elapsed, usedHelp, storageKey]);

  const wordsDone = useMemo(() => {
    return puzzle.words.filter((w) => {
      for (let i = 0; i < w.answer.length; i++) {
        const r = w.direction === 'across' ? w.row : w.row + i;
        const c = w.direction === 'across' ? w.col + i : w.col;
        if (letters[`${r},${c}`] !== w.answer[i]) return false;
      }
      return true;
    }).length;
  }, [puzzle, letters]);

  const allDone = wordsDone === puzzle.words.length && puzzle.words.length > 0;

  useEffect(() => {
    if (!allDone || completed) return;
    setCompleted(true);
    playSuccess();
    if (!trackStreak) return;
    const today = dayKey(puzzleDate);
    // Niente punti e niente serie se la partita è stata completata con un
    // aiuto (Suggerimento, Rivela, Rivela tutto) oppure se era già completa
    // quando è stata aperta: ad esempio risolta in una sessione vera
    // precedente, o rivelata prima di questo controllo. I punti si
    // guadagnano solo risolvendo di persona, dal vivo.
    if (usedHelp) {
      setPointsEarned(0);
      setNoPointsReason('help');
      return;
    }
    if (completeAtLoadRef.current) {
      setPointsEarned(0);
      setNoPointsReason(getPoints().awarded['cruciverba'] === today ? 'already' : 'precompleted');
      return;
    }
    // Punti solo per il cruciverba del giorno (trackStreak): la base
    // cresce con la difficoltà (Facile 100, Medio 150, Difficile 200)
    // più un bonus fino a 50 in base al tempo, una sola volta al giorno.
    // Massimi: Facile 150, Medio 200, Difficile 250.
    const bonus = Math.max(0, 50 - Math.floor(elapsed / 60));
    setPointsEarned(addPoints('cruciverba', LEVEL_BASE_POINTS[level] + bonus, today));
    try {
      const raw = localStorage.getItem('cg-streak');
      const s = raw ? (JSON.parse(raw) as { count: number; last: string }) : null;
      let count = 1;
      if (s) {
        if (s.last === today) count = s.count;
        else if (isYesterday(s.last, today)) count = s.count + 1;
      }
      localStorage.setItem('cg-streak', JSON.stringify({ count, last: today }));
      setStreak(count);
    } catch {
      // ignore
    }
  }, [allDone, completed, puzzleDate, trackStreak, elapsed, level, usedHelp]);

  const selectCell = useCallback(
    (r: number, c: number) => {
      if (answerAt(r, c) === null) return;
      setSelected((prev) => {
        if (prev.row === r && prev.col === c) {
          const other: Dir = prev.dir === 'across' ? 'down' : 'across';
          if (wordFor({ row: r, col: c }, other)) {
            return { row: r, col: c, dir: other };
          }
          return prev;
        }
        const dir = wordFor({ row: r, col: c }, prev.dir) ? prev.dir : prev.dir === 'across' ? 'down' : 'across';
        return { row: r, col: c, dir };
      });
      gridRef.current?.focus();
    },
    [answerAt, wordFor],
  );

  const typeLetter = useCallback(
    (raw: string) => {
      const ch = stripAccents(raw).toUpperCase();
      if (!/^[A-Z]$/.test(ch)) return;
      const word = currentWord;
      if (!word) return;
      const key = `${selected.row},${selected.col}`;
      setLetters((prev) => ({ ...prev, [key]: ch }));
      setWrong((prev) => {
        if (!prev.has(key)) return prev;
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
      // advance within the word
      const idx =
        word.direction === 'across'
          ? selected.col - word.col
          : selected.row - word.row;
      if (idx < word.answer.length - 1) {
        setSelected((prev) =>
          word.direction === 'across'
            ? { ...prev, col: prev.col + 1 }
            : { ...prev, row: prev.row + 1 },
        );
      }
    },
    [currentWord, selected],
  );

  const backspace = useCallback(() => {
    const word = currentWord;
    const key = `${selected.row},${selected.col}`;
    if (letters[key]) {
      setLetters((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      setWrong((prev) => {
        if (!prev.has(key)) return prev;
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
      return;
    }
    if (!word) return;
    const idx =
      word.direction === 'across' ? selected.col - word.col : selected.row - word.row;
    if (idx > 0) {
      setSelected((prev) =>
        word.direction === 'across'
          ? { ...prev, col: prev.col - 1 }
          : { ...prev, row: prev.row - 1 },
      );
    }
  }, [currentWord, letters, selected]);

  const moveArrow = useCallback(
    (dr: number, dc: number) => {
      let r = selected.row + dr;
      let c = selected.col + dc;
      while (r >= 0 && c >= 0 && r < size && c < size && answerAt(r, c) === null) {
        r += dr;
        c += dc;
      }
      if (r >= 0 && c >= 0 && r < size && c < size) {
        selectCell(r, c);
      }
    },
    [selected, size, answerAt, selectCell],
  );

  const nextWord = useCallback(() => {
    const sorted = [...puzzle.words].sort((a, b) =>
      a.number === b.number
        ? a.direction === 'across'
          ? -1
          : 1
        : a.number - b.number,
    );
    const idx = sorted.findIndex(
      (w) => w.number === currentWord?.number && w.direction === currentWord?.direction,
    );
    const next = sorted[(idx + 1) % sorted.length];
    if (next) {
      setSelected({ row: next.row, col: next.col, dir: next.direction });
    }
  }, [puzzle, currentWord]);

  const prevWord = useCallback(() => {
    const sorted = [...puzzle.words].sort((a, b) =>
      a.number === b.number
        ? a.direction === 'across'
          ? -1
          : 1
        : a.number - b.number,
    );
    const idx = sorted.findIndex(
      (w) => w.number === currentWord?.number && w.direction === currentWord?.direction,
    );
    const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
    if (prev) {
      setSelected({ row: prev.row, col: prev.col, dir: prev.direction });
    }
  }, [puzzle, currentWord]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) prevWord();
      else nextWord();
      return;
    }
    if (e.key === ' ') {
      e.preventDefault();
      selectCell(selected.row, selected.col);
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      backspace();
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveArrow(-1, 0);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveArrow(1, 0);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveArrow(0, -1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveArrow(0, 1);
      return;
    }
    if (/^[a-zA-Z]$/.test(e.key)) {
      typeLetter(e.key);
      playTick();
    }
  };

  const check = () => {
    const next = new Set<string>();
    for (const key of Object.keys(letters)) {
      const [r, c] = key.split(',').map(Number);
      if (letters[key] !== answerAt(r, c)) next.add(key);
    }
    setWrong(next);
  };

  const hint = () => {
    if (completed) return;
    const word = currentWord;
    if (!word) return;
    const key = `${selected.row},${selected.col}`;
    const answer = answerAt(selected.row, selected.col);
    if (!answer) return;
    // Un suggerimento riempie la casella giusta: la partita non assegna
    // più punti (i punti si guadagnano solo risolvendo di persona).
    setUsedHelp(true);
    setLetters((prev) => ({ ...prev, [key]: answer }));
    setWrong((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  };

  const revealWord = () => {
    if (completed) return;
    const word = currentWord;
    if (!word) return;
    // Rivelare una parola riempie le caselle giuste: la partita non
    // assegna più punti (i punti si guadagnano solo risolvendo di persona).
    setUsedHelp(true);
    setLetters((prev) => {
      const next = { ...prev };
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'across' ? word.row : word.row + i;
        const c = word.direction === 'across' ? word.col + i : word.col;
        next[`${r},${c}`] = word.answer[i];
      }
      return next;
    });
    setWrong((prev) => {
      const next = new Set(prev);
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'across' ? word.row : word.row + i;
        const c = word.direction === 'across' ? word.col + i : word.col;
        next.delete(`${r},${c}`);
      }
      return next;
    });
  };

  const clearWord = () => {
    const word = currentWord;
    if (!word) return;
    setLetters((prev) => {
      const next = { ...prev };
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'across' ? word.row : word.row + i;
        const c = word.direction === 'across' ? word.col + i : word.col;
        delete next[`${r},${c}`];
      }
      return next;
    });
  };

  const revealAll = () => {
    if (completed) return;
    // Rivelare tutto riempie lo schema: la partita non assegna più punti
    // (i punti si guadagnano solo risolvendo di persona).
    setUsedHelp(true);
    setLetters((prev) => {
      const next = { ...prev };
      for (const word of puzzle.words) {
        for (let i = 0; i < word.answer.length; i++) {
          const r = word.direction === 'across' ? word.row : word.row + i;
          const c = word.direction === 'across' ? word.col + i : word.col;
          next[`${r},${c}`] = word.answer[i];
        }
      }
      return next;
    });
    setWrong(new Set());
  };

  const restart = () => {
    // Ricomincia azzera tutto, anche l'aiuto usato: è un nuovo tentativo,
    // e solo così i punti tornano possibili.
    setLetters({});
    setWrong(new Set());
    setElapsed(0);
    setCompleted(false);
    setUsedHelp(false);
    completeAtLoadRef.current = false;
    setNoPointsReason(null);
    setPointsEarned(null);
    startedAtRef.current = Date.now();
  };

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  const wordCells = useMemo(() => {
    if (!currentWord) return new Set<string>();
    const set = new Set<string>();
    for (let i = 0; i < currentWord.answer.length; i++) {
      const r = currentWord.direction === 'across' ? currentWord.row : currentWord.row + i;
      const c = currentWord.direction === 'across' ? currentWord.col + i : currentWord.col;
      set.add(`${r},${c}`);
    }
    return set;
  }, [currentWord]);

  const acrossWords = puzzle.words.filter((w) => w.direction === 'across');
  const downWords = puzzle.words.filter((w) => w.direction === 'down');

  const clueList = (words: PuzzleWord[], dir: Dir, scrollable = false, tall = false) => (
    <div>
      <h2 className="mb-2 font-display text-base font-semibold text-ink">
        {dir === 'across' ? 'Orizzontali' : 'Verticali'}
      </h2>
      <ul
        className={`space-y-0.5 ${
          scrollable
            ? tall
              ? 'lg:max-h-[380px] lg:overflow-y-auto lg:pr-2'
              : 'lg:max-h-[216px] lg:overflow-y-auto lg:pr-2'
            : ''
        }`}
      >
        {words.map((w) => {
          const done = (() => {
            for (let i = 0; i < w.answer.length; i++) {
              const r = w.direction === 'across' ? w.row : w.row + i;
              const c = w.direction === 'across' ? w.col + i : w.col;
              if (letters[`${r},${c}`] !== w.answer[i]) return false;
            }
            return true;
          })();
          const active = currentWord?.number === w.number && currentWord?.direction === w.direction;
          return (
            <li key={`${w.direction}-${w.number}`}>
              <button
                type="button"
                onClick={() => {
                  setSelected({ row: w.row, col: w.col, dir: w.direction });
                  setMobileTab(w.direction);
                  gridRef.current?.focus();
                }}
                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left leading-snug ${
                  largeText ? 'text-[17px]' : 'text-[15px]'
                } ${
                  active ? 'bg-raised font-medium text-ink' : 'text-ink-2 hover:bg-raised'
                }`}
              >
                <span
                  className={`tnum w-6 shrink-0 pt-0.5 text-right text-ink-3 ${
                    largeText ? 'text-[15px]' : 'text-[13px]'
                  }`}
                >
                  {w.number}
                </span>
                <span className="flex-1">
                  {w.clue}
                  {' '}
                  <span className="tnum text-ink-3">({w.answer.length})</span>
                </span>
                {done && <Check size={16} className="mt-0.5 shrink-0 text-ink-3" aria-label="Risolto" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div>
      <div
        className={
          threeColumn
            ? 'flex flex-col gap-6 lg:grid lg:grid-cols-[440px_minmax(0,1fr)_minmax(0,1fr)]'
            : 'flex flex-col gap-8 lg:flex-row'
        }
      >
        <div className="w-full lg:w-[440px] lg:shrink-0">
          <div
            ref={gridRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            role="grid"
            aria-label="Cruciverba"
            className="grid w-full select-none gap-px overflow-hidden rounded-md border border-ink/20 bg-ink/25 shadow-sm outline-none"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {puzzle.grid.map((rowStr, r) =>
              rowStr.split('').map((ch, c) => {
                if (ch === '#') {
                  return <div key={`${r}-${c}`} className="aspect-square bg-ink" aria-hidden="true" />;
                }
                const key = `${r},${c}`;
                const isSelected = selected.row === r && selected.col === c;
                const inWord = wordCells.has(key);
                const num = cellNumber.get(key);
                const isWrong = wrong.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    role="gridcell"
                    aria-label={`Riga ${r + 1}, colonna ${c + 1}${num ? `, definizione ${num}` : ''}`}
                    onClick={() => selectCell(r, c)}
                    className={`relative aspect-square w-full bg-surface text-center font-sans font-medium uppercase leading-none ${
                      largeText
                        ? size >= 13
                          ? 'text-xl sm:text-2xl'
                          : 'text-2xl sm:text-3xl'
                        : size >= 13
                          ? 'text-base sm:text-xl'
                          : 'text-lg sm:text-2xl'
                    } ${
                      inWord ? 'bg-highlight' : ''
                    } ${
                      isSelected ? 'z-10 shadow-[inset_0_0_0_2px_#B3272D]' : ''
                    } ${isWrong ? 'text-accent underline decoration-accent' : 'text-ink'}`}
                  >
                    {num !== undefined && (
                      <span className="tnum absolute left-[2px] top-[1px] text-[8px] leading-none text-ink-2 sm:text-[9px]">
                        {num}
                      </span>
                    )}
                    {hiddenCells && hiddenCells.find((h) => h.row === r && h.col === c) && (
                      <span className="tnum absolute right-[1px] top-[1px] flex h-[11px] w-[11px] items-center justify-center rounded-full border border-accent text-[7px] leading-none text-accent sm:h-[12px] sm:w-[12px] sm:text-[8px]">
                        {hiddenCells.find((h) => h.row === r && h.col === c)?.index}
                      </span>
                    )}
                    {letters[key] ?? ''}
                  </button>
                );
              }),
            )}
          </div>

          <div className="no-print mt-3 flex items-center justify-between gap-2 text-sm">
            <span className="tnum text-ink-2">
              {mm}:{ss}
            </span>
            <span className="tnum text-ink-2">
              {`${wordsDone} / ${puzzle.words.length} parole`}
            </span>
          </div>

          <div className="no-print mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={check}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Check size={16} /> Verifica
            </button>
            <button
              type="button"
              onClick={hint}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Lightbulb size={16} /> Suggerimento
            </button>
            <button
              type="button"
              onClick={revealWord}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Eraser size={16} /> Rivela
            </button>
            <button
              type="button"
              onClick={revealAll}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Eye size={16} /> Rivela tutto
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Printer size={16} /> Stampa
            </button>
            <button
              type="button"
              onClick={clearWord}
              className="rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              Cancella parola
            </button>
            <button
              type="button"
              onClick={restart}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <RotateCcw size={16} /> Ricomincia
            </button>
          </div>

          {trackStreak && (
            <p className="no-print mt-2 text-xs leading-relaxed text-ink-2">
              Attenzione: se usi Suggerimento o Rivela, non guadagni punti per questa partita.
            </p>
          )}

          <p className="no-print mt-3 text-xs leading-relaxed text-ink-3">
            La partita si salva in questo browser, nessun account.
          </p>

          {completed && (
            <div className="mt-4 rounded-xl border border-ink/15 bg-surface p-4">
              <p className="font-display text-lg font-semibold text-ink">Cruciverba completato</p>
              <p className="mt-1 text-sm text-ink-2">
                Tempo <span className="tnum">{mm}:{ss}</span>
                {trackStreak && streak > 0 && (
                  <>
                    {' '}· serie di <span className="tnum text-accent">{streak} {streak === 1 ? 'giorno' : 'giorni'}</span>
                  </>
                )}
              </p>
              {trackStreak && pointsEarned !== null && pointsEarned > 0 && (
                <p className="mt-1 text-sm text-ink-2">
                  Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>.
                </p>
              )}
              {trackStreak && pointsEarned === 0 && noPointsReason === 'help' && (
                <p className="mt-1 text-sm text-ink-2">
                  Hai usato un suggerimento o la rivelazione: questa partita non assegna punti.
                </p>
              )}
              {trackStreak && pointsEarned === 0 && noPointsReason === 'precompleted' && (
                <p className="mt-1 text-sm text-ink-2">
                  Questa partita era già completata quando l'hai aperta: non assegna punti.
                </p>
              )}
              {trackStreak && pointsEarned === 0 && (noPointsReason === 'already' || noPointsReason === null) && (
                <p className="mt-1 text-sm text-ink-2">
                  Punti già assegnati oggi per questo cruciverba.
                </p>
              )}
              {trackStreak && !isArchive && pointsEarned !== null && pointsEarned > 0 && (
                <PublishScore
                  gameId="cruciverba"
                  points={pointsEarned}
                  date={dayKey(puzzleDate)}
                  isToday={!isArchive}
                />
              )}
              {isArchive && (
                <p className="mt-1 text-sm text-ink-2">
                  Questa è una partita dell'archivio: non assegna punti.
                </p>
              )}
              <button
                type="button"
                onClick={onPlayTomorrow}
                className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
              >
                {nextLabel ?? 'Gioca domani'}
              </button>
            </div>
          )}

          <div className="no-print mt-4 flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={prevWord}
              className="rounded-lg border border-ink/15 bg-surface p-2 text-ink"
              aria-label="Definizione precedente"
            >
              <ArrowLeft size={18} />
            </button>
            <p
              className={`min-h-[44px] flex-1 rounded-lg border border-ink/15 bg-surface px-3 py-2 leading-snug text-ink ${
                largeText ? 'text-[17px]' : 'text-[15px]'
              }`}
            >
              {currentWord ? (
                <>
                  <span className="tnum mr-2 text-ink-3">{currentWord.number}</span>
                  {`${currentWord.direction === 'across' ? 'Orizzontale' : 'Verticale'}: ${currentWord.clue} (${currentWord.answer.length})`}
                </>
              ) : (
                'Tocca una casella per cominciare'
              )}
            </p>
            <button
              type="button"
              onClick={nextWord}
              className="rounded-lg border border-ink/15 bg-surface p-2 text-ink"
              aria-label="Definizione successiva"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="no-print mt-3 lg:hidden">
            <div className="mb-2 flex gap-2" role="tablist" aria-label="Definizioni">
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'across'}
                onClick={() => setMobileTab('across')}
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  mobileTab === 'across' ? 'bg-ink text-paper' : 'bg-raised text-ink-2'
                }`}
              >
                Orizzontali
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'down'}
                onClick={() => setMobileTab('down')}
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  mobileTab === 'down' ? 'bg-ink text-paper' : 'bg-raised text-ink-2'
                }`}
              >
                Verticali
              </button>
            </div>
            {mobileTab === 'across' ? clueList(acrossWords, 'across') : clueList(downWords, 'down')}
          </div>
        </div>

        {threeColumn ? (
          <>
            <div className="hidden rounded-xl border border-ink/15 bg-surface p-4 shadow-sm lg:block">
              {clueList(acrossWords, 'across', true, true)}
            </div>
            <div className="hidden rounded-xl border border-ink/15 bg-surface p-4 shadow-sm lg:block">
              {clueList(downWords, 'down', true, true)}
            </div>
          </>
        ) : (
          <div className="hidden w-full flex-1 space-y-6 lg:block lg:max-w-[420px]">
            {clueList(acrossWords, 'across', true)}
            {clueList(downWords, 'down', true)}
          </div>
        )}
      </div>

      <div className="no-print fixed inset-x-0 bottom-0 z-40 hidden border-t border-ink/15 bg-paper px-3 pb-3 pt-2 pointer-coarse:block">
        <div className="mx-auto max-w-[480px] space-y-1.5">
          <div className="flex gap-1.5">
            {ACCENTED.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => typeLetter(ch)}
                className="h-10 flex-1 rounded-lg border border-ink/15 bg-surface text-base font-medium text-ink"
              >
                {ch}
              </button>
            ))}
          </div>
          {KEY_ROWS.map((row) => (
            <div key={row} className="flex gap-1.5">
              {row.split('').map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => typeLetter(ch)}
                  className="h-11 flex-1 rounded-lg border border-ink/15 bg-surface text-base font-medium text-ink"
                >
                  {ch}
                </button>
              ))}
            </div>
          ))}
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => selectCell(selected.row, selected.col)}
              className="flex h-11 flex-1 items-center justify-center gap-1 rounded-lg border border-ink/15 bg-surface text-sm text-ink"
              aria-label="Cambia direzione"
            >
              <ArrowLeftRight size={16} /> Direzione
            </button>
            <button
              type="button"
              onClick={backspace}
              className="flex h-11 flex-1 items-center justify-center rounded-lg border border-ink/15 bg-surface text-ink"
              aria-label="Cancella"
            >
              <Delete size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
