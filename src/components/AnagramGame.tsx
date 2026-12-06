import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lightbulb, RotateCcw, Shuffle } from 'lucide-react';
import { dateSeed, pickDailyWord, scrambleWord, todayStr, touchStreak } from '../lib/dailyGame';
import { mulberry32 } from '../lib/wordSearch';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

interface Tile {
  id: number;
  letter: string;
}

const MAX_HINTS = 2;

/**
 * Anagramma del giorno: una parola al giorno, scelta con la data come seme,
 * con le lettere mescolate e la definizione del dizionario come indizio.
 * Tocca le tessere per formare la parola, oppure scrivila con la tastiera.
 * Si vince con 100 punti più un bonus fino a 50 in base al tempo, solo la
 * prima volta che l'anagramma del giorno viene risolto. Le partite
 * dell'archivio (un giorno passato) non assegnano punti e non toccano la serie.
 */
export const AnagramGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const word = useMemo(() => pickDailyWord(gameDate, 5, 8, 'anagrammi'), [gameDate]);

  const [bank, setBank] = useState<Tile[]>(() => {
    const rng = mulberry32(dateSeed(dateKey, 'anagrammi-scramble'));
    return scrambleWord(word.answer, rng)
      .split('')
      .map((letter, id) => ({ id, letter }));
  });
  const [answerIds, setAnswerIds] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [hints, setHints] = useState<string[]>([]);
  const [status, setStatus] = useState<'playing' | 'won'>('playing');
  const [elapsed, setElapsed] = useState(0);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [streak, setStreak] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const startedAtRef = useRef<number>(Date.now());
  const awardedRef = useRef(false);

  const answer = useMemo(
    () =>
      answerIds
        .map((id) => bank.find((t) => t.id === id)?.letter ?? '')
        .join(''),
    [answerIds, bank],
  );
  const usedIds = useMemo(() => new Set(answerIds), [answerIds]);

  // Timer.
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  // Quando la risposta è completa, si controlla da sola.
  useEffect(() => {
    if (status !== 'playing' || answerIds.length !== word.answer.length) return;
    if (answer === word.answer) {
      setStatus('won');
    } else {
      setAttempts((a) => a + 1);
      setMessage('Non è la parola giusta, riprova.');
      setAnswerIds([]);
    }
  }, [answer, answerIds.length, status, word]);

  // Vittoria: punti e serie, una sola volta al giorno. Le partite
  // dell'archivio non assegnano punti e non toccano la serie.
  useEffect(() => {
    if (status !== 'won' || awardedRef.current) return;
    awardedRef.current = true;
    playSuccess();
    if (!isToday) return;
    const bonus = Math.max(0, 50 - Math.floor(elapsed / 6));
    const earned = addPoints('anagrammi', 100 + bonus, dateKey);
    setPointsEarned(earned);
    setStreak(touchStreak(dateKey));
  }, [status, elapsed, dateKey, isToday]);

  const tapBank = (tile: Tile) => {
    if (status !== 'playing' || usedIds.has(tile.id)) return;
    playTick();
    setMessage(null);
    setAnswerIds((prev) => [...prev, tile.id]);
  };

  const tapAnswer = (id: number) => {
    if (status !== 'playing') return;
    playTick();
    setAnswerIds((prev) => prev.filter((x) => x !== id));
  };

  const typeLetter = useCallback(
    (raw: string) => {
      if (status !== 'playing') return;
      const ch = raw.toUpperCase();
      if (!/^[A-Z]$/.test(ch)) return;
      const tile = bank.find((t) => t.letter === ch && !usedIds.has(t.id));
      if (!tile) return;
      tapBank(tile);
    },
    [status, bank, usedIds],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        setAnswerIds((prev) => prev.slice(0, -1));
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) typeLetter(e.key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [typeLetter]);

  const shuffleBank = () => {
    if (status !== 'playing') return;
    setBank((prev) => {
      const rng = mulberry32(Math.floor(Math.random() * 1_000_000_000));
      const arr = [...prev];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    });
  };

  const useHint = () => {
    if (status !== 'playing' || hints.length >= MAX_HINTS) return;
    if (hints.length === 0) {
      setHints([`La parola comincia con ${word.answer[0]}.`]);
    } else {
      const pos = Math.floor(word.answer.length / 2);
      setHints((prev) => [
        ...prev,
        `La ${pos + 1}a lettera è ${word.answer[pos]}.`,
      ]);
    }
  };

  const clearAnswer = () => {
    if (status !== 'playing') return;
    setAnswerIds([]);
    setMessage(null);
  };

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Anagramma del giorno</p>

      <div className="mt-3 flex items-center justify-between gap-2 text-sm">
        <span className="tnum text-ink-2">{mm}:{ss}</span>
        <span className="tnum text-ink-2">
          {`${attempts} ${attempts === 1 ? 'tentativo sbagliato' : 'tentativi sbagliati'}`}
        </span>
      </div>

      <p className="mt-3 text-sm font-medium text-ink">Indizio</p>
      <p className="mt-1 text-[17px] leading-snug text-ink">{word.clue}</p>

      <div className="mt-5" aria-label="La tua risposta">
        <div className="flex min-h-[52px] flex-wrap items-center justify-center gap-1.5 rounded-xl border border-ink/15 bg-surface p-2">
          {answerIds.length === 0 && (
            <span className="text-sm text-ink-3">Tocca le lettere qui sotto</span>
          )}
          {answerIds.map((id) => {
            const tile = bank.find((t) => t.id === id)!;
            return (
              <button
                key={id}
                type="button"
                onClick={() => tapAnswer(id)}
                disabled={status !== 'playing'}
                aria-label={`Togli la lettera ${tile.letter}`}
                className="flex h-11 w-9 items-center justify-center rounded-lg border border-ink/20 bg-highlight text-xl font-semibold uppercase text-ink"
              >
                {tile.letter}
              </button>
            );
          })}
          {Array.from({ length: word.answer.length - answerIds.length }).map((_, i) => (
            <span
              key={`empty-${i}`}
              className="flex h-11 w-9 items-center justify-center rounded-lg border border-dashed border-ink/20 text-xl text-ink-3"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {message && (
        <p className="mt-3 text-center text-sm text-accent" role="status">
          {message}
        </p>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-1.5" aria-label="Lettere mescolate">
        {bank.map((tile) => {
          const used = usedIds.has(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => tapBank(tile)}
              disabled={status !== 'playing' || used}
              aria-label={`Lettera ${tile.letter}`}
              className={`flex h-11 w-9 items-center justify-center rounded-lg border text-xl font-semibold uppercase transition-opacity ${
                used
                  ? 'border-ink/10 bg-raised text-ink-3 opacity-40'
                  : 'border-ink/20 bg-surface text-ink hover:bg-raised'
              }`}
            >
              {tile.letter}
            </button>
          );
        })}
      </div>

      {hints.length > 0 && (
        <ul className="mt-4 space-y-1">
          {hints.map((h, i) => (
            <li key={i} className="rounded-lg bg-raised px-3 py-2 text-sm text-ink-2">
              Suggerimento: {h}
            </li>
          ))}
        </ul>
      )}

      {status === 'playing' && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={shuffleBank}
            className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
          >
            <Shuffle size={16} /> Mescola
          </button>
          <button
            type="button"
            onClick={useHint}
            disabled={hints.length >= MAX_HINTS}
            className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised disabled:opacity-50"
          >
            <Lightbulb size={16} /> Suggerimento {`(${hints.length}/${MAX_HINTS})`}
          </button>
          <button
            type="button"
            onClick={clearAnswer}
            className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
          >
            <RotateCcw size={16} /> Cancella
          </button>
        </div>
      )}

      {status === 'won' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Anagramma risolto!</p>
          <p className="mt-1 text-sm text-ink-2">
            La parola era <strong className="tnum text-ink">{word.answer}</strong> ({word.answer.length}{' '}
            lettere), in <span className="tnum">{mm}:{ss}</span> con {attempts}{' '}
            {attempts === 1 ? 'tentativo sbagliato' : 'tentativi sbagliati'}.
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
            <p className="mt-1 text-sm text-ink-2">
              Punti già assegnati oggi per gli anagrammi.
            </p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="anagrammi"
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
            {isToday
              ? 'Domani un nuovo anagramma. Intanto prova gli altri giochi.'
              : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}
    </div>
  );
};
