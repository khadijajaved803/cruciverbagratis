import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

// Piccole anteprime animate per le carte dei giochi in home: ogni gioco ha
// la sua animazione (le lettere che si compilano, la parola che si trova,
// le caselle che si rivelano, le tessere che si riordinano, la risposta che
// viene scelta). Leggere (solo temporizzatori, niente immagini) e con
// prefers-reduced-motion rispettato: in quel caso si mostra lo stato finale.

export type GameVisualKind = 'crossword' | 'wordsearch' | 'hangman' | 'anagram' | 'quiz';

/** Ciclo di passi: avanza di un passo ogni stepMs, resta fermo holdMs alla
 *  fine e ricomincia. Con movimento ridotto resta sempre all'ultimo passo. */
function useLoop(total: number, stepMs: number, holdMs: number): number {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const delay = step < total ? stepMs : holdMs;
    const id = window.setTimeout(() => {
      setStep((s) => (s >= total ? 0 : s + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [step, reduced, total, stepMs, holdMs]);
  return reduced ? total : step;
}

// Cruciverba: SOLE in orizzontale e LUNA in verticale si incrociano.
const CROSS_GRID: (string | null)[][] = [
  ['S', 'O', 'L', 'E'],
  [null, null, 'U', null],
  [null, null, 'N', null],
  [null, null, 'A', null],
];
const CROSS_FILL = ['0,0', '0,1', '0,2', '0,3', '1,2', '2,2', '3,2'];

function CrosswordVisual() {
  const step = useLoop(CROSS_FILL.length, 260, 2400);
  return (
    <div
      className="grid w-[104px] gap-px"
      style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}
      aria-hidden="true"
    >
      {CROSS_GRID.map((row, r) =>
        row.map((letter, c) => {
          if (!letter) return <div key={`${r}-${c}`} className="aspect-square" />;
          const idx = CROSS_FILL.indexOf(`${r},${c}`);
          const shown = idx >= 0 && idx < step;
          return (
            <div
              key={`${r}-${c}`}
              className="relative aspect-square rounded-[3px] bg-white"
            >
              <span
                className={`absolute inset-0 flex items-center justify-center font-display text-lg font-medium text-ink transition-opacity duration-200 ${
                  shown ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {letter}
              </span>
            </div>
          );
        }),
      )}
    </div>
  );
}

// Crucipuzzle: la parola SOLE si illumina nella griglia.
const SEARCH_GRID = [
  ['C', 'A', 'S', 'A', 'T'],
  ['S', 'O', 'L', 'E', 'R'],
  ['M', 'E', 'L', 'A', 'N'],
  ['P', 'E', 'R', 'A', 'O'],
  ['N', 'O', 'T', 'T', 'E'],
];

function WordSearchVisual() {
  const step = useLoop(4, 320, 2400);
  return (
    <div
      className="grid w-[120px] gap-px"
      style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}
      aria-hidden="true"
    >
      {SEARCH_GRID.map((row, r) =>
        row.map((letter, c) => {
          const found = r === 1 && c < step;
          return (
            <div
              key={`${r}-${c}`}
              className={`flex aspect-square items-center justify-center rounded-[3px] font-display text-base font-medium ${
                found ? 'bg-white text-ink' : 'text-white/85'
              }`}
            >
              {letter}
            </div>
          );
        }),
      )}
    </div>
  );
}

// Impiccato: le caselle della parola SOLE si rivelano una alla volta.
function HangmanVisual() {
  const step = useLoop(4, 380, 2400);
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {'SOLE'.split('').map((letter, i) => (
        <span
          key={i}
          className="flex h-11 w-9 items-center justify-center rounded-lg bg-white font-display text-xl font-medium text-ink"
        >
          <span className={`transition-opacity duration-200 ${i < step ? 'opacity-100' : 'opacity-0'}`}>
            {letter}
          </span>
        </span>
      ))}
    </div>
  );
}

// Anagrammi: le tessere NCAE si riordinano in CANE.
function AnagramVisual() {
  const step = useLoop(4, 380, 2400);
  const scrambled = 'NCAE';
  const solved = 'CANE';
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {solved.split('').map((letter, i) => {
        const fixed = i < step;
        return (
          <span
            key={i}
            className={`flex h-11 w-9 items-center justify-center rounded-lg font-display text-xl font-medium transition-colors duration-200 ${
              fixed ? 'bg-white text-ink' : 'bg-white/25 text-white'
            }`}
          >
            {fixed ? letter : scrambled[i]}
          </span>
        );
      })}
    </div>
  );
}

// Quiz: la domanda e la risposta giusta che viene scelta.
function QuizVisual() {
  const step = useLoop(1, 900, 2600);
  const options = ['SOL', 'LUNA', 'MARE'];
  return (
    <div className="w-full max-w-[220px] px-3" aria-hidden="true">
      <p className="text-center text-[13px] font-medium leading-snug text-white">
        La stella che ci scalda
      </p>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {options.map((opt) => {
          const picked = step >= 1 && opt === 'SOL';
          return (
            <span
              key={opt}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-medium ${
                picked ? 'bg-white text-ink' : 'bg-white/20 text-white'
              }`}
            >
              {picked && <Check size={13} className="text-correct" />}
              {opt}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export const GameCardVisual: React.FC<{ kind: GameVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'crossword':
      return <CrosswordVisual />;
    case 'wordsearch':
      return <WordSearchVisual />;
    case 'hangman':
      return <HangmanVisual />;
    case 'anagram':
      return <AnagramVisual />;
    case 'quiz':
      return <QuizVisual />;
  }
};
