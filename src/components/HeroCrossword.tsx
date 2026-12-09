import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { isGoogleTranslateActive } from '../lib/translate';

// A small animated preview crossword for the homepage hero, in the spirit of
// the competitors' homepages (Cruciverba Lab leads with the grid itself).
// Four real Italian words cross on a 5x4 grid; the letters fill in one by
// one, like someone solving it, then the grid clears and the loop starts
// again. It is a preview, not today's puzzle (that lives on /cruciverba/).
// Layout (row, col): SOLE across row 0, LUNA down col 2, CANE across row 2,
// PIANO across row 3.

type Cell = { letter: string; num?: number } | null;

const GRID: Cell[][] = [
  [{ letter: 'S', num: 1 }, { letter: 'O' }, { letter: 'L', num: 2 }, { letter: 'E' }, null],
  [null, null, { letter: 'U' }, null, null],
  [{ letter: 'C', num: 3 }, { letter: 'A' }, { letter: 'N' }, { letter: 'E' }, null],
  [{ letter: 'P', num: 4 }, { letter: 'I' }, { letter: 'A' }, { letter: 'N' }, { letter: 'O' }],
];

// The order the letters are revealed in, word by word. A cell shared by two
// words is revealed the first time its word is filled.
const FILL: { r: number; c: number; word: number }[] = [
  { r: 0, c: 0, word: 0 },
  { r: 0, c: 1, word: 0 },
  { r: 0, c: 2, word: 0 },
  { r: 0, c: 3, word: 0 },
  { r: 1, c: 2, word: 1 },
  { r: 2, c: 2, word: 1 },
  { r: 3, c: 2, word: 1 },
  { r: 2, c: 0, word: 2 },
  { r: 2, c: 1, word: 2 },
  { r: 2, c: 3, word: 2 },
  { r: 3, c: 0, word: 3 },
  { r: 3, c: 1, word: 3 },
  { r: 3, c: 3, word: 3 },
  { r: 3, c: 4, word: 3 },
];

const WORD_CELLS: { r: number; c: number }[][] = [
  [
    { r: 0, c: 0 },
    { r: 0, c: 1 },
    { r: 0, c: 2 },
    { r: 0, c: 3 },
  ],
  [
    { r: 0, c: 2 },
    { r: 1, c: 2 },
    { r: 2, c: 2 },
    { r: 3, c: 2 },
  ],
  [
    { r: 2, c: 0 },
    { r: 2, c: 1 },
    { r: 2, c: 2 },
    { r: 2, c: 3 },
  ],
  [
    { r: 3, c: 0 },
    { r: 3, c: 1 },
    { r: 3, c: 2 },
    { r: 3, c: 3 },
    { r: 3, c: 4 },
  ],
];

const TOTAL = FILL.length;

interface HeroCrosswordProps {
  onPlay: () => void;
}

export const HeroCrossword: React.FC<HeroCrosswordProps> = ({ onPlay }) => {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [step, setStep] = useState(0);
  // Con Google Translate attivo il DOM della griglia viene mutato da
  // Google Translate (avvolge i nodi di testo): i re-render a intervalli
  // dell'animazione combatterebbero quel DOM mutato e React crollerebbe
  // con insertBefore/NotFoundError. In quel caso la griglia viene resa
  // statica, già completa (stato finale dell'animazione), senza timer.
  const [translated] = useState(() => isGoogleTranslateActive());

  useEffect(() => {
    if (reduced || translated) return;
    const delay = step < TOTAL ? 170 : 2800;
    const id = window.setTimeout(() => {
      // Google Translate può attivarsi DOPO il mount (l'utente tocca
      // "Traduci" nella barra di Chrome): in quel momento il DOM viene
      // mutato e un altro setStep farebbe crollare React con
      // insertBefore/NotFoundError. Se la traduzione è attiva ora, ci
      // fermiamo senza aggiornare lo stato: nessun nuovo tick viene
      // programmato e la griglia resta congelata così com'è, senza che
      // React tocchi il DOM mutato. Il controllo al mount da solo non
      // basta, perché la traduzione parte dopo.
      if (isGoogleTranslateActive()) return;
      setStep((s) => (s >= TOTAL ? 0 : s + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [step, reduced, translated]);

  const shown = reduced || translated ? TOTAL : step;
  const activeWord = shown < TOTAL ? FILL[shown].word : -1;

  const fillIndex = new Map<string, number>();
  FILL.forEach((f, i) => fillIndex.set(`${f.r},${f.c}`, i));

  const inActiveWord = (r: number, c: number) =>
    activeWord >= 0 && WORD_CELLS[activeWord].some((p) => p.r === r && p.c === c);
  const isCurrent = (r: number, c: number) =>
    shown < TOTAL && FILL[shown].r === r && FILL[shown].c === c;

  return (
    <a
      href="/cruciverba/"
      onClick={(e) => {
        e.preventDefault();
        onPlay();
      }}
      aria-label="Gioca al cruciverba del giorno — anteprima animata del gioco"
      className="group block w-full rounded-2xl border border-ink/15 bg-surface p-5 text-left shadow-sm transition hover:border-ink/30 hover:shadow-md sm:p-6"
    >
      <figure
        role="img"
        aria-label="Anteprima animata del cruciverba: le parole SOLE, LUNA, CANE e PIANO si incrociano in una piccola griglia e si compilano lettera per lettera."
      >
        <div className="flex items-center justify-between gap-3">
          <p className="tnum text-[13px] font-medium tracking-wide text-accent">
            Anteprima del gioco
          </p>
          <span className="flex items-center gap-1 text-sm font-medium text-ink group-hover:text-accent">
            Gioca ora{' '}
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </span>
        </div>

        <div
          className="mx-auto mt-4 grid w-full max-w-[320px] select-none gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/25"
          style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}
          aria-hidden="true"
        >
          {GRID.map((row, r) =>
            row.map((cell, c) => {
              if (!cell) {
                return <div key={`${r}-${c}`} className="aspect-square bg-ink" />;
              }
              const idx = fillIndex.get(`${r},${c}`) ?? 0;
              const revealed = idx < shown;
              const active = inActiveWord(r, c);
              const current = isCurrent(r, c);
              return (
                <div
                  key={`${r}-${c}`}
                  className={`relative aspect-square ${active ? 'bg-highlight' : 'bg-surface'} ${
                    current ? 'shadow-[inset_0_0_0_2px_#B3272D]' : ''
                  }`}
                >
                  {cell.num !== undefined && (
                    <span className="tnum absolute left-[3px] top-[2px] text-[10px] leading-none text-ink-2">
                      {cell.num}
                    </span>
                  )}
                  <span
                    className={`absolute inset-0 flex items-center justify-center font-display text-[28px] leading-none text-ink transition-opacity duration-200 ${
                      revealed ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {cell.letter}
                  </span>
                </div>
              );
            }),
          )}
        </div>

        <figcaption className="mt-4 text-sm leading-relaxed text-ink-2">
          SOLE, LUNA, CANE e PIANO si incrociano. Ogni mattina un nuovo schema, facile,
          medio e difficile — tocca per giocare al cruciverba del giorno.
        </figcaption>
      </figure>
    </a>
  );
};
