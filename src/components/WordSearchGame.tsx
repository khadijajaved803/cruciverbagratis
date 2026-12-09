import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Eye, RotateCcw } from 'lucide-react';
import {
  buildWordSearch,
  lineCells,
  type GridCell,
} from '../lib/wordSearch';
import { todayStr } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';

interface WordSearchGameProps {
  /** Words to hide in the grid (the game takes the first `wordCount`). */
  words: string[];
  size: number;
  wordCount: number;
  /** Change to build a fresh grid. */
  seed: number;
  /** Called when the user asks for a new grid. */
  onNewGame: () => void;
}

function keyOf(cell: GridCell): string {
  return `${cell.row},${cell.col}`;
}

/**
 * Playable word search: drag (or tap-tap) from the first to the last letter
 * of a hidden word, in any direction. Found words light up and are struck
 * from the list. Works with touch and mouse.
 */
export const WordSearchGame: React.FC<WordSearchGameProps> = ({
  words,
  size,
  wordCount,
  seed,
  onNewGame,
}) => {
  const puzzle = useMemo(
    () => buildWordSearch(words.slice(0, wordCount), size, seed),
    [words, size, wordCount, seed],
  );
  const hidden = useMemo(
    () => puzzle.placed.map((p) => p.word).sort((a, b) => a.localeCompare(b, 'it')),
    [puzzle],
  );

  const [found, setFound] = useState<Set<string>>(new Set());
  const [foundCells, setFoundCells] = useState<Map<string, string>>(new Map());
  const [anchor, setAnchor] = useState<GridCell | null>(null);
  const [end, setEnd] = useState<GridCell | null>(null);
  const [selecting, setSelecting] = useState(false);
  const [wrongCells, setWrongCells] = useState<Set<string>>(new Set());
  const [elapsed, setElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const awardedRef = useRef(false);
  const startedAtRef = useRef<number>(Date.now());
  const wrongTimerRef = useRef<number | null>(null);

  const done = found.size === hidden.length && hidden.length > 0;

  useEffect(() => {
    setFound(new Set());
    setFoundCells(new Map());
    setAnchor(null);
    setEnd(null);
    setSelecting(false);
    setElapsed(0);
    setCompleted(false);
    setPointsEarned(null);
    awardedRef.current = false;
    startedAtRef.current = Date.now();
  }, [puzzle]);

  useEffect(() => {
    if (done) setCompleted(true);
    if (done || completed) return;
    const id = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [done, completed]);

  // Tutte le parole trovate dal giocatore: 50 punti più 5 per ogni parola,
  // una sola volta al giorno. Le ripetizioni dello stesso giorno danno 0
  // punti, e mostrare la soluzione non assegna punti: le parole rivelate
  // non contano come trovate.
  useEffect(() => {
    if (!done || awardedRef.current) return;
    awardedRef.current = true;
    const earned = addPoints('crucipuzzle', 50 + 5 * hidden.length, todayStr());
    setPointsEarned(earned);
  }, [done, hidden.length]);

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
    };
  }, []);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  const line = useMemo(() => {
    if (!anchor || !end) return [] as GridCell[];
    return lineCells(anchor, end) ?? [];
  }, [anchor, end]);
  const lineKeys = useMemo(() => new Set(line.map(keyOf)), [line]);

  const commitLine = (a: GridCell, b: GridCell) => {
    const cells = lineCells(a, b);
    if (!cells || cells.length < 2) return;
    const letters = cells.map((c) => puzzle.grid[c.row][c.col]).join('');
    const reversed = [...letters].reverse().join('');
    const match = puzzle.placed.find((p) => p.word === letters || p.word === reversed);
    if (match) {
      setFound((prev) => new Set(prev).add(match.word));
      setFoundCells((prev) => {
        const next = new Map(prev);
        match.cells.forEach((c) => next.set(keyOf(c), match.word));
        return next;
      });
    } else {
      const keys = new Set(cells.map(keyOf));
      setWrongCells(keys);
      if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = window.setTimeout(() => setWrongCells(new Set()), 500);
    }
  };

  const onCellDown = (cell: GridCell) => (e: React.PointerEvent) => {
    e.preventDefault();
    if (completed) return;
    if (anchor && !selecting) {
      // Tap-tap: the pending start cell meets its end cell.
      commitLine(anchor, cell);
      setAnchor(null);
      setEnd(null);
      return;
    }
    setAnchor(cell);
    setEnd(cell);
    setSelecting(true);
  };

  const onCellEnter = (cell: GridCell) => {
    if (!selecting || !anchor) return;
    const cells = lineCells(anchor, cell);
    if (cells) setEnd(cell);
  };

  const onPointerUp = () => {
    if (!selecting || !anchor || !end) return;
    setSelecting(false);
    if (line.length >= 2) {
      commitLine(anchor, end);
      setAnchor(null);
      setEnd(null);
    }
    // A single tap keeps the anchor pending for tap-tap selection.
  };

  // Mostra la soluzione: evidenzia dove sono nascoste le parole, ma non le
  // segna come trovate dal giocatore. Così il completamento resta onesto:
  // solo le parole trovate da soli contano per i punti, e mostrare la
  // soluzione non assegna niente.
  const revealAll = () => {
    const next = new Map<string, string>();
    puzzle.placed.forEach((p) => p.cells.forEach((c) => next.set(keyOf(c), p.word)));
    setFoundCells(next);
    setCompleted(true);
  };

  return (
    <div>
      <div className="no-print mt-3 flex items-center justify-between gap-2 text-sm">
        <span className="tnum text-ink-2">
          {mm}:{ss}
        </span>
        <span className="tnum text-ink-2">
          {`${found.size} / ${hidden.length} parole trovate`}
        </span>
      </div>

      <div
        className="mt-3 grid w-full touch-none select-none"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          if (selecting) setSelecting(false);
        }}
        role="presentation"
      >
        {puzzle.grid.map((rowStr, r) =>
          rowStr.split('').map((ch, c) => {
            const k = `${r},${c}`;
            const isFound = foundCells.has(k);
            const isLine = lineKeys.has(k);
            const isWrong = wrongCells.has(k);
            return (
              <button
                key={k}
                type="button"
                aria-label={`Riga ${r + 1}, colonna ${c + 1}, lettera ${ch}`}
                onPointerDown={onCellDown({ row: r, col: c })}
                onPointerEnter={() => onCellEnter({ row: r, col: c })}
                className={`relative aspect-square w-full border border-ink/10 text-center font-sans font-medium uppercase leading-none ${
                  size >= 13 ? 'text-base sm:text-xl' : 'text-lg sm:text-2xl'
                } ${
                  isFound
                    ? 'bg-highlight text-ink'
                    : isWrong
                      ? 'bg-accent/15 text-accent'
                      : isLine
                        ? 'bg-highlight/60 text-ink'
                        : 'bg-surface text-ink'
                }`}
              >
                {ch}
              </button>
            );
          }),
        )}
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onNewGame}
          className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
        >
          <RotateCcw size={16} /> Nuovo schema
        </button>
        <button
          type="button"
          onClick={revealAll}
          className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
        >
          <Eye size={16} /> Mostra la soluzione
        </button>
      </div>

      {completed && (
        <div className="no-print mt-4 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">
            {done ? 'Tutte le parole trovate!' : 'Soluzione mostrata'}
          </p>
          <p className="mt-1 text-sm text-ink-2">
            {done
              ? `Hai trovato ${hidden.length} parole in ${mm}:${ss}.`
              : `Ecco dove erano nascoste le ${hidden.length} parole.`}
          </p>
          {done && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>.
            </p>
          )}
          {done && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Punti già assegnati oggi per il crucipuzzle.
            </p>
          )}
          {done && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="crucipuzzle"
              points={pointsEarned}
              date={todayStr()}
              isToday
            />
          )}
          <button
            type="button"
            onClick={onNewGame}
            className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Gioca un altro schema
          </button>
        </div>
      )}

      <div className="mt-5">
        <h2 className="font-display text-base font-semibold text-ink">Parole da trovare</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {hidden.map((w) => {
            const isFound = found.has(w);
            return (
              <li
                key={w}
                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${
                  isFound
                    ? 'border-correct/40 bg-correct/10 text-ink-3 line-through'
                    : 'border-ink/20 text-ink'
                }`}
              >
                {/* Il Check resta sempre nel DOM e si nasconde con una
                  classe: con Google Translate attivo inserire e rimuovere
                  l'icona davanti al testo (nodo avvolto da Translate)
                  farebbe crollare React con insertBefore/NotFoundError. */}
                <Check size={14} className={isFound ? 'text-correct' : 'hidden'} />
                {w}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
