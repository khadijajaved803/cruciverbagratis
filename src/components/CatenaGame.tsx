import React, { useEffect, useMemo, useRef, useState } from 'react';
import { normalizeWord, pickDailyChain } from '../lib/dailyBatch2';
import { todayStr } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MIDDLE = 6;
const WORD_POINTS = [100, 67, 33, 0];
const MAX_HINTS = 2;

type Status = 'playing' | 'done';

interface SavedCatena {
  inputs: string[];
  correct: boolean[];
  hints: number[];
  startedAt: number;
  finishedSeconds: number | null;
  status: Status;
}

function loadDaily(key: string, resetIfFinished = false): SavedCatena {
  const empty: SavedCatena = {
    inputs: Array<string>(MIDDLE).fill(''),
    correct: Array<boolean>(MIDDLE).fill(false),
    hints: Array<number>(MIDDLE).fill(0),
    startedAt: Date.now(),
    finishedSeconds: null,
    status: 'playing',
  };
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const s = JSON.parse(raw) as Partial<SavedCatena>;
    const saved: SavedCatena = {
      inputs: Array.isArray(s.inputs)
        ? Array.from({ length: MIDDLE }, (_, i) => typeof s.inputs?.[i] === 'string' ? s.inputs[i] : '')
        : empty.inputs,
      correct: Array.isArray(s.correct)
        ? Array.from({ length: MIDDLE }, (_, i) => s.correct?.[i] === true)
        : empty.correct,
      hints: Array.isArray(s.hints)
        ? Array.from({ length: MIDDLE }, (_, i) => {
            const h = s.hints?.[i];
            return typeof h === 'number' && h >= 0 && h <= MAX_HINTS ? h : 0;
          })
        : empty.hints,
      startedAt: typeof s.startedAt === 'number' ? s.startedAt : empty.startedAt,
      finishedSeconds: typeof s.finishedSeconds === 'number' ? s.finishedSeconds : null,
      status: s.status === 'done' ? 'done' : 'playing',
    };
    // Regola (solo al caricamento della pagina, resetIfFinished): una
    // catena già chiusa non si mostra come già fatta, ma si ricomincia da
    // una griglia vuota, rigiocabile senza punti (la dedupe di addPoints
    // copre la rivincita). Una catena incompleta si ripristina come prima.
    if (resetIfFinished && saved.status === 'done') {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
      return empty;
    }
    return saved;
  } catch {
    return empty;
  }
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Catena di parole: la catena del giorno ha 8 parole, la prima e l'ultima
 * sono mostrate, le 6 in mezzo sono nascoste. Ogni parola nascosta mostra
 * la prima lettera e la lunghezza; un suggerimento rivela una lettera in
 * più (al massimo 2 per parola). Ogni parola vale 100 punti, ogni
 * suggerimento toglie un terzo (100, 67, 33, 0), più un bonus tempo fino
 * a 50 punti (50 meno 1 per ogni minuto passato). La partita non si può
 * perdere: si chiude solo quando la catena è completa. I punti si
 * guadagnano solo la prima volta che si completa la catena di oggi.
 */
export const CatenaGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-catena-${dateKey}`;
  const chain = useMemo(() => pickDailyChain(gameDate), [gameDate]);
  const words = chain.words;
  const phrases = chain.phrases;

  const initial = useMemo(() => loadDaily(storageKey, true), [storageKey]);
  const [inputs, setInputs] = useState<string[]>(initial.inputs);
  const [correct, setCorrect] = useState<boolean[]>(initial.correct);
  const [hints, setHints] = useState<number[]>(initial.hints);
  const [startedAt] = useState<number>(initial.startedAt);
  const [finishedSeconds, setFinishedSeconds] = useState<number | null>(initial.finishedSeconds);
  const [status, setStatus] = useState<Status>(initial.status);
  const [message, setMessage] = useState<string | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    initial.status === 'done' ? 0 : null,
  );
  const [now, setNow] = useState(() => Date.now());
  const awardedRef = useRef(false);

  // La partita del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ inputs, correct, hints, startedAt, finishedSeconds, status }),
      );
    } catch {
      // ignore
    }
  }, [inputs, correct, hints, startedAt, finishedSeconds, status, storageKey]);

  // Orologio: un secondo alla volta finché la catena è aperta.
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  const elapsedSeconds = finishedSeconds ?? Math.max(0, Math.floor((now - startedAt) / 1000));

  // Catena chiusa: si ferma l'orologio e si passa al pannello finale.
  useEffect(() => {
    if (status === 'playing' && correct.every(Boolean)) {
      setFinishedSeconds(Math.floor((Date.now() - startedAt) / 1000));
      setStatus('done');
      playSuccess();
    }
  }, [correct, status, startedAt]);

  const wordPoints = useMemo(
    () =>
      hints.map((h, i) => {
        // Se i suggerimenti mostrano già tutta la parola (le parole di 3
        // lettere con 2 suggerimenti), la parola vale 0: la risposta è
        // stata data, non risolta.
        const word = words[i + 1];
        if (word && 1 + h >= word.length) return 0;
        return WORD_POINTS[Math.min(h, WORD_POINTS.length - 1)];
      }),
    [hints, words],
  );
  const timeBonus = useMemo(
    () => (finishedSeconds === null ? 0 : Math.max(0, 50 - Math.floor(finishedSeconds / 60))),
    [finishedSeconds],
  );
  const totalPoints = useMemo(
    () => wordPoints.reduce((a, b) => a + b, 0) + timeBonus,
    [wordPoints, timeBonus],
  );

  // Catena chiusa con la partita di oggi: punti una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti.
  useEffect(() => {
    if (status !== 'done' || awardedRef.current || finishedSeconds === null) return;
    awardedRef.current = true;
    if (!isToday) return;
    const earned = addPoints('catena-di-parole', totalPoints, dateKey);
    setPointsEarned(earned);
  }, [status, finishedSeconds, totalPoints, dateKey, isToday]);

  const setInput = (i: number, value: string) => {
    setInputs((prev) => prev.map((v, j) => (j === i ? value.toUpperCase() : v)));
    setMessage(null);
  };

  const checkRow = (i: number) => {
    if (correct[i] || status !== 'playing') return;
    const typed = normalizeWord(inputs[i]);
    if (!typed) {
      setMessage('Scrivi una parola.');
      return;
    }
    if (typed === words[i + 1]) {
      playSuccess();
      setCorrect((prev) => prev.map((v, j) => (j === i ? true : v)));
      setMessage(null);
    } else {
      playTick();
      setMessage(`"${inputs[i].trim().toUpperCase()}" non è la parola giusta. Riprova.`);
    }
  };

  const checkAll = () => {
    if (status !== 'playing') return;
    let anyWrong = false;
    let anyEmpty = false;
    const next = correct.map((c, i) => {
      if (c) return true;
      const typed = normalizeWord(inputs[i]);
      if (!typed) {
        anyEmpty = true;
        return false;
      }
      const ok = typed === words[i + 1];
      if (!ok) anyWrong = true;
      return ok;
    });
    setCorrect(next);
    if (next.every(Boolean)) {
      setMessage(null);
    } else if (anyEmpty) {
      setMessage('Scrivi le parole mancanti, poi controlla.');
    } else if (anyWrong) {
      setMessage('Alcune parole non sono giuste. Riprova.');
    }
  };

  const hint = (i: number) => {
    if (correct[i] || status !== 'playing' || hints[i] >= MAX_HINTS) return;
    playTick();
    setHints((prev) => prev.map((v, j) => (j === i ? v + 1 : v)));
    setMessage(null);
  };

  const pattern = (i: number): string => {
    const word = words[i + 1];
    const revealed = word.slice(0, 1 + hints[i]);
    return `${revealed}${'_'.repeat(word.length - revealed.length)}`
      .split('')
      .join(' ');
  };

  return (
    <div className="mx-auto max-w-[560px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Catena di parole</p>
      <p className="mt-1 text-sm text-ink-2">
        Chiudi la catena di 8 parole: la prima e l'ultima sono date, le 6 in mezzo tocca a te.
        Ogni parola nascosta mostra la prima lettera e la lunghezza.
      </p>
      <p className="tnum mt-2 text-sm text-ink-2">
        Tempo: <span className="font-medium text-ink">{formatTime(elapsedSeconds)}</span>
        {' · '}Parole trovate:{' '}
        <span className="font-medium text-ink">{correct.filter(Boolean).length} di {MIDDLE}</span>
      </p>

      <ol className="mt-4 space-y-2" aria-label="Catena di parole">
        {words.map((word, idx) => {
          const isEdge = idx === 0 || idx === words.length - 1;
          if (isEdge) {
            return (
              <li
                key={idx}
                className="flex items-center gap-3 rounded-xl border border-ink/15 bg-raised px-4 py-3"
              >
                <span className="tnum w-6 shrink-0 text-sm font-medium text-ink-3">{idx + 1}.</span>
                <span className="font-display text-lg font-semibold tracking-wide text-ink">{word}</span>
                <span className="ml-auto text-xs text-ink-3">parola data</span>
              </li>
            );
          }
          const i = idx - 1;
          const done = correct[i];
          return (
            <li
              key={idx}
              className={`rounded-xl border px-4 py-3 ${
                done ? 'border-correct/50 bg-correct/10' : 'border-ink/15 bg-surface'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="tnum w-6 shrink-0 text-sm font-medium text-ink-3">{idx + 1}.</span>
                <span className="tnum font-display text-lg font-semibold tracking-[0.2em] text-ink" aria-label={`${word.length} lettere, prima lettera ${word[0]}`}>
                  {done ? word : pattern(i)}
                </span>
                <span className="text-xs text-ink-3">{word.length} lettere</span>
                {done && <span className="ml-auto text-sm font-medium text-correct">Giusta</span>}
              </div>
              {!done && (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={inputs[i]}
                    onChange={(e) => setInput(i, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') checkRow(i);
                    }}
                    placeholder="Scrivi la parola"
                    aria-label={`Parola ${idx + 1} della catena, ${word.length} lettere`}
                    autoCapitalize="characters"
                    autoComplete="off"
                    className="min-w-0 flex-1 rounded-lg border border-ink/20 bg-surface px-3 py-2 text-base uppercase text-ink"
                  />
                  <button
                    type="button"
                    onClick={() => checkRow(i)}
                    className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
                  >
                    Verifica
                  </button>
                  <button
                    type="button"
                    onClick={() => hint(i)}
                    disabled={hints[i] >= MAX_HINTS}
                    className="rounded-lg border border-ink/20 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised disabled:opacity-50"
                  >
                    Suggerimento ({hints[i]}/{MAX_HINTS})
                  </button>
                </div>
              )}
              {!done && hints[i] > 0 && (
                <p className="mt-1 text-xs text-ink-3">
                  Suggerimenti usati: {hints[i]}. Questa parola ora vale {wordPoints[i]} punti.
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {message && (
        <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
          {message}
        </p>
      )}

      {status === 'playing' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs leading-relaxed text-ink-3">
            Ogni parola vale 100 punti, ogni suggerimento toglie un terzo (100, 67, 33).
            Bonus tempo fino a 50 punti.
          </p>
          <button
            type="button"
            onClick={checkAll}
            className="rounded-lg border border-ink/20 bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-raised"
          >
            Controlla tutte
          </button>
        </div>
      )}

      {status === 'done' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Catena chiusa!</p>
          <p className="mt-1 text-sm text-ink-2">
            Hai chiuso la catena in{' '}
            <span className="tnum font-medium text-ink">{formatTime(finishedSeconds ?? 0)}</span>.
          </p>
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>
              {' '}({wordPoints.reduce((a, b) => a + b, 0)} per le parole, {timeBonus} di bonus tempo).
            </p>
          )}
          {isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per la catena di parole.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="catena-di-parole"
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
          <div className="mt-4">
            <p className="text-sm font-medium text-ink">Le 7 espressioni della catena</p>
            <ol className="mt-2 space-y-1.5">
              {phrases.map((phrase, i) => (
                <li key={i} className="text-sm leading-relaxed text-ink-2">
                  <span className="tnum font-medium text-ink">{i + 1}.</span>{' '}
                  <span className="font-medium text-ink">{words[i]} + {words[i + 1]}</span>
                  {' = '}{phrase}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            {isToday ? 'Domani una nuova catena di parole.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        La prima lettera è sempre mostrata. Un suggerimento rivela una lettera in più, al massimo
        2 per parola, e toglie punti. Gli accenti non contano.
      </p>
    </div>
  );
};
