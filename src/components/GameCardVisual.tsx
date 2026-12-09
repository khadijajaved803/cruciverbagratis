import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { isGoogleTranslateActive } from '../lib/translate';

// Piccole anteprime animate per le carte dei giochi in home: ogni gioco ha
// la sua animazione (le lettere che si compilano, la parola che si trova,
// le caselle che si rivelano, le tessere che si riordinano, la risposta che
// viene scelta, la parola indovinata, la parola che si forma, i numeri che
// si decifrano). Leggere (solo temporizzatori, niente immagini) e con
// prefers-reduced-motion rispettato: in quel caso si mostra lo stato finale.
// Ogni carta mostra parole diverse: nessuna parola si ripete tra le carte.

export type GameVisualKind =
  | 'crossword'
  | 'wordsearch'
  | 'hangman'
  | 'anagram'
  | 'quiz'
  | 'wordle'
  | 'spelling'
  | 'cryptogram'
  | 'chain'
  | 'clues'
  | 'groups';

/** Ciclo di passi: avanza di un passo ogni stepMs, resta fermo holdMs alla
 *  fine e ricomincia. Con movimento ridotto resta sempre all'ultimo passo.
 *  Come l'eroe (HeroCrossword): con Google Translate attivo il DOM viene
 *  mutato (nodi di testo avvolti) e i re-render a intervalli combatterebbero
 *  quel DOM mutato — in particolare QuizVisual e CluesVisual inserivano e
 *  rimuovevano l'icona Check davanti al testo a ogni ciclo, e React
 *  crollava con insertBefore/NotFoundError. Ora il Check resta sempre nel
 *  DOM e si nasconde solo con una classe (come nelle pagine di gioco), e
 *  in più, quando la traduzione viene rilevata, l'animazione resta ferma
 *  sullo stato finale, senza timer. */
function useLoop(total: number, stepMs: number, holdMs: number): number {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [translated] = useState(() => isGoogleTranslateActive());
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced || translated) return;
    const delay = step < total ? stepMs : holdMs;
    const id = window.setTimeout(() => {
      // Come l'eroe: Google Translate può attivarsi DOPO il mount. Se è
      // attivo ora, ci fermiamo senza aggiornare lo stato (nessun nuovo
      // tick, nessun re-render nel DOM mutato) invece di crollare con
      // insertBefore/NotFoundError.
      if (isGoogleTranslateActive()) return;
      setStep((s) => (s >= total ? 0 : s + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [step, reduced, translated, total, stepMs, holdMs]);
  return reduced || translated ? total : step;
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

// Crucipuzzle: la parola MARE si illumina nella griglia. La griglia è
// costruita così che SOLE non compaia in nessuna riga, colonna o diagonale.
const SEARCH_GRID = [
  ['C', 'A', 'S', 'A', 'T'],
  ['M', 'A', 'R', 'E', 'P'],
  ['L', 'I', 'O', 'N', 'E'],
  ['P', 'E', 'R', 'A', 'L'],
  ['N', 'O', 'T', 'T', 'A'],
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

// Impiccato: le caselle della parola FIORE si rivelano una alla volta.
function HangmanVisual() {
  const step = useLoop(5, 380, 2400);
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {'FIORE'.split('').map((letter, i) => (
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

// Quiz: la domanda e la risposta giusta che viene scelta (GATTO).
function QuizVisual() {
  const step = useLoop(1, 900, 2600);
  const options = ['GATTO', 'LUPO', 'ORSO'];
  return (
    <div className="w-full max-w-[260px] px-3" aria-hidden="true">
      <p className="text-center text-[13px] font-medium leading-snug text-white">
        L'animale che miagola
      </p>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {options.map((opt) => {
          const picked = step >= 1 && opt === 'GATTO';
          return (
            <span
              key={opt}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-medium ${
                picked ? 'bg-white text-ink' : 'bg-white/20 text-white'
              }`}
            >
              {/* Il Check resta sempre nel DOM e si nasconde con una
                  classe (come in WordSearchGame / CinqueIndiziGame): con
                  Google Translate attivo il nodo di testo accanto viene
                  avvolto in <font> e staccato dallo span, e un
                  inserimento/rimozione condizionale del Check farebbe
                  crollare React con insertBefore/NotFoundError. */}
              <Check size={13} className={picked ? 'text-correct' : 'hidden'} />
              {opt}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Parola del giorno: la parola PIANO si indovina, tessera per tessera, con
// i colori verde (giusta al posto giusto), ocra (presente altrove) e grigio
// (assente). P verde, I grigio, A ocra, N grigio, O verde.
const WORDLE_TILES: { letter: string; bg: string }[] = [
  { letter: 'P', bg: '#2E7D32' },
  { letter: 'I', bg: '#787C7E' },
  { letter: 'A', bg: '#C9B458' },
  { letter: 'N', bg: '#787C7E' },
  { letter: 'O', bg: '#2E7D32' },
];

function WordleVisual() {
  const step = useLoop(WORDLE_TILES.length, 300, 2400);
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {WORDLE_TILES.map((tile, i) => {
        const shown = i < step;
        return (
          <span
            key={i}
            className="flex h-11 w-11 items-center justify-center rounded-lg border font-display text-xl font-semibold text-white transition-all duration-200"
            style={
              shown
                ? { backgroundColor: tile.bg, borderColor: tile.bg, opacity: 1 }
                : { backgroundColor: 'rgba(255,255,255,0.25)', borderColor: 'rgba(255,255,255,0.4)', opacity: 1 }
            }
          >
            <span className={shown ? 'opacity-100' : 'opacity-0'}>{tile.letter}</span>
          </span>
        );
      })}
    </div>
  );
}

// Sette lettere: dalle 7 lettere si forma la parola PESCA, una lettera
// alla volta.
const SPELLING_SET = ['P', 'E', 'S', 'C', 'A', 'T', 'R'];

function SpellingVisual() {
  const step = useLoop(5, 380, 2400);
  return (
    <div className="flex flex-col items-center gap-2.5" aria-hidden="true">
      <div className="flex gap-1">
        {SPELLING_SET.map((ch, i) => (
          <span
            key={i}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-white/25 font-display text-sm font-medium text-white"
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="flex gap-1.5">
        {'PESCA'.split('').map((letter, i) => (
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
    </div>
  );
}

// Cruciverba crittografato: le caselle con i numeri si decifrano e la
// parola LIBRO appare, lettera per lettera. I numeri seguono la prima
// apparizione: L=1, I=2, B=3, R=4, O=5.
const CRYPTO_LETTERS = ['L', 'I', 'B', 'R', 'O'];

function CryptogramVisual() {
  const step = useLoop(CRYPTO_LETTERS.length, 380, 2400);
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {CRYPTO_LETTERS.map((letter, i) => {
        const shown = i < step;
        return (
          <span
            key={i}
            className="relative flex h-12 w-10 items-center justify-center rounded-lg bg-white"
          >
            <span className="tnum absolute left-[3px] top-[2px] text-[9px] leading-none text-ink-2">
              {i + 1}
            </span>
            <span
              className={`pt-1 font-display text-xl font-semibold text-ink transition-opacity duration-200 ${
                shown ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {letter}
            </span>
          </span>
        );
      })}
    </div>
  );
}

// Catena di parole: le parole MONTE, VERDE e PRATO si legano una
// all'altra e si rivelano una alla volta, dall'alto in basso.
const CHAIN_WORDS = ['MONTE', 'VERDE', 'PRATO'];

function ChainVisual() {
  const step = useLoop(CHAIN_WORDS.length, 380, 2400);
  return (
    <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
      {CHAIN_WORDS.map((word, i) => (
        <span
          key={word}
          className="flex h-9 w-28 items-center justify-center rounded-lg bg-white font-display text-base font-medium text-ink"
        >
          <span className={`transition-opacity duration-200 ${i < step ? 'opacity-100' : 'opacity-0'}`}>
            {word}
          </span>
        </span>
      ))}
    </div>
  );
}

// Cinque indizi: la domanda e la parola giusta che viene scelta (CORSA).
function CluesVisual() {
  const step = useLoop(1, 900, 2600);
  const options = ['CORSA', 'GARA'];
  return (
    <div className="w-full max-w-[260px] px-3" aria-hidden="true">
      <p className="text-center text-[13px] font-medium leading-snug text-white">
        Si lega a TEMPO
      </p>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {options.map((opt) => {
          const picked = step >= 1 && opt === 'CORSA';
          return (
            <span
              key={opt}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-medium ${
                picked ? 'bg-white text-ink' : 'bg-white/20 text-white'
              }`}
            >
              {/* Come in QuizVisual sopra: il Check resta sempre nel DOM e
                  si nasconde con una classe, mai inserito/rimosso, per non
                  far crollare React con insertBefore/NotFoundError quando
                  Google Translate avvolge il testo in <font>. */}
              <Check size={13} className={picked ? 'text-correct' : 'hidden'} />
              {opt}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Quattro gruppi: la griglia di 16 lettere con il gruppo dei frutti
// (MELA, PERA, KIWI, FICO) che si illumina riga per riga.
const GROUPS_GRID = [
  ['M', 'E', 'L', 'A'],
  ['P', 'E', 'R', 'A'],
  ['K', 'I', 'W', 'I'],
  ['F', 'I', 'C', 'O'],
];

function GroupsVisual() {
  const step = useLoop(GROUPS_GRID.length, 380, 2400);
  return (
    <div
      className="grid w-[120px] gap-px"
      style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}
      aria-hidden="true"
    >
      {GROUPS_GRID.map((row, r) =>
        row.map((letter, c) => {
          const found = r < step;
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
    case 'wordle':
      return <WordleVisual />;
    case 'spelling':
      return <SpellingVisual />;
    case 'cryptogram':
      return <CryptogramVisual />;
    case 'chain':
      return <ChainVisual />;
    case 'clues':
      return <CluesVisual />;
    case 'groups':
      return <GroupsVisual />;
  }
};
