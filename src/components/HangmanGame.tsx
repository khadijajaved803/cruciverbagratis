import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { DailyWord } from '../data/dailyWords';
import {
  pickDailyWord,
  pickRandomWord,
  todayStr,
  touchStreak,
} from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MAX_WRONG = 6;
const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

type Status = 'playing' | 'won' | 'lost';
type Mode = 'daily' | 'practice';

interface SavedDaily {
  guessed: string[];
  status: Status;
}

function loadDaily(key: string, resetIfFinished = false): SavedDaily {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const s = JSON.parse(raw) as Partial<SavedDaily>;
      const saved: SavedDaily = {
        guessed: Array.isArray(s.guessed) ? s.guessed.filter((g) => /^[A-Z]$/.test(g)) : [],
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
        return { guessed: [], status: 'playing' };
      }
      return saved;
    }
  } catch {
    // ignore
  }
  return { guessed: [], status: 'playing' };
}

/**
 * Impiccato del giorno: una parola al giorno, scelta con la data come seme,
 * con la definizione del dizionario come indizio. 6 errori e la partita è
 * persa. La modalità pratica pesca una parola a caso e non dà punti.
 * I punti si guadagnano solo la prima volta che la parola del giorno viene
 * indovinata: 100 punti più 10 per ogni errore rimasto. Le partite
 * dell'archivio (un giorno passato) non assegnano punti e non toccano la serie.
 */
export const HangmanGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-impiccato-${dateKey}`;
  const dailyWord = useMemo(() => pickDailyWord(gameDate, 4, 9, 'impiccato'), [gameDate]);

  const [mode, setMode] = useState<Mode>('daily');
  const [word, setWord] = useState<DailyWord>(dailyWord);
  const [guessed, setGuessed] = useState<string[]>(() => loadDaily(storageKey, true).guessed);
  const [status, setStatus] = useState<Status>(() => loadDaily(storageKey, true).status);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    loadDaily(storageKey, true).status === 'won' ? 0 : null,
  );
  const [streak, setStreak] = useState<number | null>(null);
  const awardedRef = useRef(false);

  const guessedSet = useMemo(() => new Set(guessed), [guessed]);
  const wrongLetters = useMemo(
    () => guessed.filter((l) => !word.answer.includes(l)),
    [guessed, word],
  );
  const wrong = wrongLetters.length;
  const remaining = MAX_WRONG - wrong;
  const won = word.answer.split('').every((ch) => guessedSet.has(ch));
  const lost = wrong >= MAX_WRONG;

  // La partita del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    if (mode !== 'daily') return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ guessed, status }));
    } catch {
      // ignore
    }
  }, [guessed, status, mode, storageKey]);

  // La parola è indovinata o gli errori sono finiti: la partita si chiude.
  useEffect(() => {
    if (status !== 'playing') return;
    if (won) {
      setStatus('won');
      playSuccess();
    } else if (lost) {
      setStatus('lost');
    }
  }, [won, lost, status]);

  // Vittoria con la parola del giorno: punti e serie, una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti e non toccano la serie.
  useEffect(() => {
    if (status !== 'won' || mode !== 'daily' || awardedRef.current) return;
    awardedRef.current = true;
    if (!isToday) return;
    const earned = addPoints('impiccato', 100 + 10 * remaining, dateKey);
    setPointsEarned(earned);
    setStreak(touchStreak(dateKey));
  }, [status, mode, remaining, dateKey, isToday]);

  const guess = useCallback(
    (raw: string) => {
      const ch = raw.toUpperCase();
      if (!/^[A-Z]$/.test(ch) || status !== 'playing' || guessedSet.has(ch)) return;
      playTick();
      setGuessed((prev) => [...prev, ch]);
    },
    [status, guessedSet],
  );

  // Tastiera fisica: lettere e Backspace (Backspace non fa niente qui, ma
  // la tastiera a schermo ha solo le lettere).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (/^[a-zA-Z]$/.test(e.key)) guess(e.key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guess]);

  const startPractice = () => {
    awardedRef.current = false;
    setMode('practice');
    setWord(pickRandomWord(4, 9, dailyWord.answer));
    setGuessed([]);
    setStatus('playing');
    setPointsEarned(null);
    setStreak(null);
  };

  const backToDaily = () => {
    awardedRef.current = false;
    setMode('daily');
    setWord(dailyWord);
    const saved = loadDaily(storageKey);
    setGuessed(saved.guessed);
    setStatus(saved.status);
    setPointsEarned(saved.status === 'won' ? 0 : null);
    setStreak(null);
  };

  const gallowsPart = (stage: number) => (wrong >= stage ? 1 : 0);

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">
        {mode === 'daily' ? 'Parola del giorno' : 'Modalità pratica'}
      </p>

      <div className="mt-3 flex items-start gap-4">
        <svg
          viewBox="0 0 100 120"
          className="h-28 w-24 shrink-0 text-ink"
          aria-label={`Impiccato: ${wrong} errori su ${MAX_WRONG}`}
          role="img"
        >
          <line x1="10" y1="115" x2="60" y2="115" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(1)} />
          <line x1="25" y1="115" x2="25" y2="10" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(2)} />
          <line x1="25" y1="10" x2="75" y2="10" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(3)} />
          <line x1="75" y1="10" x2="75" y2="30" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(4)} />
          <circle cx="75" cy="42" r="11" fill="none" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(5)} />
          <path d="M75 53 L75 88 M75 65 L60 75 M75 65 L90 75 M75 88 L62 108 M75 88 L88 108" fill="none" stroke="currentColor" strokeWidth="3" opacity={gallowsPart(6)} />
        </svg>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">Indizio</p>
          <p className="mt-1 text-[17px] leading-snug text-ink">{word.clue}</p>
          <p className="tnum mt-3 text-sm text-ink-2">
            {`Errori rimasti: ${remaining} su ${MAX_WRONG}`}
          </p>
          {wrongLetters.length > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Lettere sbagliate:{' '}
              <span className="tnum text-accent">{wrongLetters.join(', ')}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-1.5" aria-label="Parola da indovinare">
        {word.answer.split('').map((ch, i) => {
          const shown = guessedSet.has(ch) || status === 'lost';
          const missed = status === 'lost' && !guessedSet.has(ch);
          return (
            <span
              key={i}
              className={`flex h-11 w-9 items-center justify-center rounded-lg border text-xl font-semibold uppercase sm:h-12 sm:w-10 ${
                missed
                  ? 'border-accent/50 bg-accent/10 text-accent'
                  : 'border-ink/20 bg-surface text-ink'
              }`}
            >
              {shown ? ch : ''}
            </span>
          );
        })}
      </div>

      {status === 'playing' && (
        <div className="mt-5 hidden space-y-1.5 pointer-coarse:block" role="group" aria-label="Tastiera">
          {KEY_ROWS.map((row) => (
            <div key={row} className="flex gap-1.5">
              {row.split('').map((ch) => {
                const used = guessedSet.has(ch);
                const right = used && word.answer.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => guess(ch)}
                    disabled={used}
                    aria-label={`Lettera ${ch}`}
                    className={`h-11 flex-1 rounded-lg border text-base font-medium ${
                      used
                        ? right
                          ? 'border-correct/40 bg-correct/10 text-correct'
                          : 'border-ink/10 bg-raised text-ink-3'
                        : 'border-ink/15 bg-surface text-ink hover:bg-raised'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {status === 'won' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Parola indovinata!</p>
          <p className="mt-1 text-sm text-ink-2">
            La parola era <strong className="tnum text-ink">{word.answer}</strong> ({word.answer.length}{' '}
            lettere), con {wrong} {wrong === 1 ? 'errore' : 'errori'}.
          </p>
          {mode === 'daily' && isToday && pointsEarned !== null && pointsEarned > 0 && (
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
          {mode === 'daily' && isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Punti già assegnati oggi per l'impiccato.
            </p>
          )}
          {mode === 'daily' && isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="impiccato"
              points={pointsEarned}
              date={dateKey}
              isToday={isToday}
            />
          )}
          {mode === 'daily' && !isToday && (
            <p className="mt-1 text-sm text-ink-2">
              Questa è una partita dell'archivio: non assegna punti.
            </p>
          )}
          {mode === 'practice' && (
            <p className="mt-1 text-sm text-ink-2">
              In pratica non si guadagnano punti: i punti si guadagnano solo con la parola del
              giorno.
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startPractice}
              className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
            >
              <RotateCcw size={16} /> Gioca un'altra parola
            </button>
            {mode === 'practice' && (
              <button
                type="button"
                onClick={backToDaily}
                className="rounded-lg border border-ink/15 bg-surface px-4 py-2 text-sm text-ink hover:bg-raised"
              >
                Torna alla parola del giorno
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'lost' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Finiscono gli errori</p>
          <p className="mt-1 text-sm text-ink-2">
            La parola era <strong className="tnum text-ink">{word.answer}</strong>: {word.clue}
          </p>
          <p className="mt-1 text-sm text-ink-2">
            {mode === 'daily'
              ? isToday
                ? 'Riprova domani con una nuova parola del giorno.'
                : 'Prova un altro giorno dall\'archivio.'
              : 'In pratica puoi riprovare subito con un\'altra parola.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startPractice}
              className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
            >
              <RotateCcw size={16} /> Gioca un'altra parola
            </button>
            {mode === 'practice' && (
              <button
                type="button"
                onClick={backToDaily}
                className="rounded-lg border border-ink/15 bg-surface px-4 py-2 text-sm text-ink hover:bg-raised"
              >
                Torna alla parola del giorno
              </button>
            )}
          </div>
        </div>
      )}

      {mode === 'practice' && status === 'playing' && (
        <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
          Modalità pratica: nessun punto, solo per allenarsi.
        </p>
      )}
    </div>
  );
};
