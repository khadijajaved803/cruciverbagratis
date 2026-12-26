import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Delete } from 'lucide-react';
import { FIVE_LETTER_WORDS } from '../data/fiveLetterWords';
import { pickDailyWord, todayStr, touchStreak } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MAX_TRIES = 6;
const WORD_LEN = 5;
const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

type LetterState = 'correct' | 'present' | 'absent';
type Status = 'playing' | 'won' | 'lost';

// Colori delle tessere (come il formato originale): verde la lettera giusta
// al posto giusto, ocra la lettera presente ma in un altro posto, grigio
// la lettera assente. Sono colori fissi del gioco, non dell'accento del sito.
const TILE_COLORS: Record<LetterState, { bg: string; fg: string }> = {
  correct: { bg: '#2E7D32', fg: '#FFFFFF' },
  present: { bg: '#C9B458', fg: '#FFFFFF' },
  absent: { bg: '#787C7E', fg: '#FFFFFF' },
};

interface SavedDaily {
  guesses: string[];
  status: Status;
}

function loadDaily(key: string, resetIfFinished = false): SavedDaily {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const s = JSON.parse(raw) as Partial<SavedDaily>;
      const saved: SavedDaily = {
        guesses: Array.isArray(s.guesses)
          ? s.guesses.filter((g) => /^[A-Z]{5}$/.test(g)).slice(0, MAX_TRIES)
          : [],
        status: s.status === 'won' || s.status === 'lost' ? s.status : 'playing',
      };
      // Regola (solo al caricamento della pagina, resetIfFinished): una
      // partita già vinta non si mostra come già risolta, ma si ricomincia
      // da una griglia vuota, rigiocabile senza punti (la dedupe di
      // addPoints copre la rivincita). Una partita persa resta invece
      // com'è: non ha assegnato punti e la risposta è mostrata, quindi
      // azzerarla darebbe un secondo tentativo con la risposta già nota.
      // Una partita incompleta si ripristina come prima.
      if (resetIfFinished && saved.status === 'won') {
        try {
          localStorage.removeItem(key);
        } catch {
          // ignore
        }
        return { guesses: [], status: 'playing' };
      }
      return saved;
    }
  } catch {
    // ignore
  }
  return { guesses: [], status: 'playing' };
}

/**
 * Colora un tentativo rispetto alla risposta, con la regola standard per le
 * lettere ripetute: prima le lettere giuste al posto giusto, poi le lettere
 * presenti contando quante ne restano nella risposta.
 */
export function scoreGuess(guess: string, answer: string): LetterState[] {
  const out: LetterState[] = Array<LetterState>(WORD_LEN).fill('absent');
  const remaining: Record<string, number> = {};
  for (let i = 0; i < WORD_LEN; i++) {
    if (guess[i] === answer[i]) {
      out[i] = 'correct';
    } else {
      remaining[answer[i]] = (remaining[answer[i]] ?? 0) + 1;
    }
  }
  for (let i = 0; i < WORD_LEN; i++) {
    if (out[i] === 'correct') continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      out[i] = 'present';
      remaining[ch] -= 1;
    }
  }
  return out;
}

/**
 * Parola del giorno: indovina la parola italiana di 5 lettere in 6 tentativi.
 * La parola del giorno si pesca dalle parole comuni del dizionario con indizi
 * (DAILY_WORDS); un tentativo deve essere una parola italiana di 5 lettere
 * (dizionario da 60.350 parole). I punti si guadagnano solo la prima volta
 * che la parola del giorno viene indovinata: 100 punti più 20 per ogni
 * tentativo rimasto. Le partite dell'archivio (un giorno passato) non
 * assegnano punti e non toccano la serie.
 */
export const WordleGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-parola-${dateKey}`;
  const answer = useMemo(() => pickDailyWord(gameDate, WORD_LEN, WORD_LEN, 'parola-del-giorno'), [gameDate]);
  const validSet = useMemo(() => new Set(FIVE_LETTER_WORDS), []);

  const [guesses, setGuesses] = useState<string[]>(() => loadDaily(storageKey, true).guesses);
  const [status, setStatus] = useState<Status>(() => loadDaily(storageKey, true).status);
  const [current, setCurrent] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    loadDaily(storageKey, true).status === 'won' ? 0 : null,
  );
  const [streak, setStreak] = useState<number | null>(null);
  const awardedRef = useRef(false);

  // La partita del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ guesses, status }));
    } catch {
      // ignore
    }
  }, [guesses, status, storageKey]);

  // Vittoria con la parola del giorno: punti e serie, una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti e non toccano la serie.
  useEffect(() => {
    if (status !== 'won' || awardedRef.current) return;
    awardedRef.current = true;
    if (!isToday) return;
    const triesUsed = guesses.length;
    const earned = addPoints('parola-del-giorno', 100 + 20 * (MAX_TRIES - triesUsed), dateKey);
    setPointsEarned(earned);
    setStreak(touchStreak(dateKey));
  }, [status, guesses.length, dateKey, isToday]);

  const keyStates = useMemo(() => {
    const map = new Map<string, LetterState>();
    const rank: Record<LetterState, number> = { absent: 0, present: 1, correct: 2 };
    for (const guess of guesses) {
      const states = scoreGuess(guess, answer.answer);
      guess.split('').forEach((ch, i) => {
        const prev = map.get(ch);
        if (!prev || rank[states[i]] > rank[prev]) map.set(ch, states[i]);
      });
    }
    return map;
  }, [guesses, answer]);

  const submit = useCallback(() => {
    if (status !== 'playing') return;
    if (current.length < WORD_LEN) {
      setMessage('Scrivi 5 lettere.');
      return;
    }
    if (!validSet.has(current)) {
      setMessage('Non è una parola italiana. Prova un\'altra parola.');
      return;
    }
    playTick();
    const next = [...guesses, current];
    setGuesses(next);
    setCurrent('');
    setMessage(null);
    if (current === answer.answer) {
      setStatus('won');
      playSuccess();
    } else if (next.length >= MAX_TRIES) {
      setStatus('lost');
    }
  }, [status, current, validSet, guesses, answer]);

  const typeLetter = useCallback(
    (raw: string) => {
      const ch = raw.toUpperCase();
      if (!/^[A-Z]$/.test(ch) || status !== 'playing' || current.length >= WORD_LEN) return;
      playTick();
      setCurrent((prev) => prev + ch);
      setMessage(null);
    },
    [status, current],
  );

  const backspace = useCallback(() => {
    if (status !== 'playing') return;
    setCurrent((prev) => prev.slice(0, -1));
  }, [status]);

  // Tastiera fisica: lettere, Backspace per cancellare, Invio per confermare.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (/^[a-zA-Z]$/.test(e.key)) typeLetter(e.key);
      else if (e.key === 'Backspace') backspace();
      else if (e.key === 'Enter') submit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [typeLetter, backspace, submit]);

  const rows: { letters: string[]; states: (LetterState | null)[] }[] = [];
  for (let r = 0; r < MAX_TRIES; r++) {
    if (r < guesses.length) {
      rows.push({ letters: guesses[r].split(''), states: scoreGuess(guesses[r], answer.answer) });
    } else if (r === guesses.length && status === 'playing') {
      const letters = current.split('');
      while (letters.length < WORD_LEN) letters.push('');
      rows.push({ letters, states: Array<LetterState | null>(WORD_LEN).fill(null) });
    } else {
      rows.push({ letters: Array<string>(WORD_LEN).fill(''), states: Array<LetterState | null>(WORD_LEN).fill(null) });
    }
  }

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Parola del giorno</p>
      <p className="mt-1 text-sm text-ink-2">
        Indovina la parola italiana di 5 lettere in {MAX_TRIES} tentativi.
      </p>

      <div className="mt-4 space-y-1.5" aria-label="Tentativi">
        {rows.map((row, r) => (
          <div key={r} className="flex justify-center gap-1.5">
            {row.letters.map((ch, c) => {
              const st = row.states[c];
              const filled = ch !== '';
              return (
                <span
                  key={c}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border text-xl font-semibold uppercase sm:h-[52px] sm:w-[52px]"
                  style={
                    st
                      ? {
                          backgroundColor: TILE_COLORS[st].bg,
                          color: TILE_COLORS[st].fg,
                          borderColor: TILE_COLORS[st].bg,
                        }
                      : {
                          backgroundColor: '#FFFFFF',
                          color: '#1C1A17',
                          borderColor: filled ? '#6B645A' : 'rgba(28, 26, 23, 0.2)',
                        }
                  }
                >
                  {ch}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      {message && (
        <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
          {message}
        </p>
      )}

      <div className="mt-5 hidden space-y-1.5 pointer-coarse:block" role="group" aria-label="Tastiera">
          {KEY_ROWS.map((row) => (
            <div key={row} className="flex gap-1.5">
              {row.split('').map((ch) => {
                const st = keyStates.get(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => typeLetter(ch)}
                    disabled={status !== 'playing'}
                    aria-label={`Lettera ${ch}`}
                    className="h-12 min-w-0 flex-1 rounded-lg border text-base font-medium disabled:opacity-70"
                    style={
                      st
                        ? {
                            backgroundColor: TILE_COLORS[st].bg,
                            color: TILE_COLORS[st].fg,
                            borderColor: TILE_COLORS[st].bg,
                          }
                        : {
                            backgroundColor: '#FFFFFF',
                            color: '#1C1A17',
                            borderColor: 'rgba(28, 26, 23, 0.15)',
                          }
                    }
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={submit}
              disabled={status !== 'playing'}
              className="h-12 flex-1 rounded-lg bg-accent text-base font-medium text-white hover:bg-accent-dark disabled:opacity-50"
            >
              Invio
            </button>
            <button
              type="button"
              onClick={backspace}
              disabled={status !== 'playing'}
              aria-label="Cancella una lettera"
              className="flex h-12 w-14 items-center justify-center rounded-lg border border-ink/15 bg-surface text-ink hover:bg-raised disabled:opacity-50"
            >
              <Delete size={20} />
            </button>
          </div>
      </div>

      {status === 'won' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Parola indovinata!</p>
          <p className="mt-1 text-sm text-ink-2">
            La parola era <strong className="tnum text-ink">{answer.answer}</strong>, indovinata
            in <span className="tnum text-ink">{guesses.length}</span>{' '}
            {guesses.length === 1 ? 'tentativo' : 'tentativi'} su {MAX_TRIES}.
          </p>
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>
              {streak !== null && streak > 0 && (
                <>
                  {' '}· serie di <span className="tnum text-accent">{streak} {streak === 1 ? 'giorno' : 'giorni'}</span>
                </>
              )}
              .
            </p>
          )}
          {isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per la parola del giorno.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="parola-del-giorno"
              points={pointsEarned}
              date={dateKey}
              isToday={isToday}
            />
          )}
          {!isToday && (
            <p className="mt-1 text-sm text-ink-2">
              Questa è una partita dell'archivio: non assegna punti.
            </p>
          )}
          <p className="mt-2 text-sm text-ink-2">
            {isToday ? 'Domani una nuova parola del giorno.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      {status === 'lost' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Finiscono i tentativi</p>
          <p className="mt-1 text-sm text-ink-2">
            La parola era <strong className="tnum text-ink">{answer.answer}</strong>
            {answer.clue ? `: ${answer.clue}` : ''}.
          </p>
          <p className="mt-1 text-sm text-ink-2">
            {isToday ? 'Riprova domani con una nuova parola del giorno.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        Verde: lettera giusta al posto giusto. Ocra: lettera presente ma in un altro posto.
        Grigio: lettera assente. Solo parole italiane di 5 lettere.
      </p>
    </div>
  );
};
