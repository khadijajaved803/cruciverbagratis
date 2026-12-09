import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Delete } from 'lucide-react';
import { puzzleFor } from '../lib/dailyPuzzle';
import { todayStr, touchStreak } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

type Status = 'playing' | 'won';

interface SavedDaily {
  key: Record<string, string>;
  status: Status;
  startedAt: number | null;
}

function loadDaily(key: string, resetIfFinished = false): SavedDaily {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const s = JSON.parse(raw) as Partial<SavedDaily>;
      const cleanKey: Record<string, string> = {};
      if (s.key && typeof s.key === 'object') {
        for (const [k, v] of Object.entries(s.key)) {
          if (/^\d+$/.test(k) && typeof v === 'string' && /^[A-Z]$/.test(v)) cleanKey[k] = v;
        }
      }
      const saved: SavedDaily = {
        key: cleanKey,
        status: s.status === 'won' ? 'won' : 'playing',
        startedAt: typeof s.startedAt === 'number' ? s.startedAt : null,
      };
      // Regola (solo al caricamento della pagina, resetIfFinished): uno
      // schema già risolto non si mostra come già fatto, ma si ricomincia
      // da una griglia vuota, rigiocabile senza punti (la dedupe di
      // addPoints copre la rivincita). Uno schema incompleto si ripristina
      // come prima.
      if (resetIfFinished && saved.status === 'won') {
        try {
          localStorage.removeItem(key);
        } catch {
          // ignore
        }
        return { key: {}, status: 'playing', startedAt: null };
      }
      return saved;
    }
  } catch {
    // ignore
  }
  return { key: {}, status: 'playing', startedAt: null };
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Cruciverba crittografato: lo stesso schema del cruciverba del giorno
 * (livello medio), ma senza definizioni. Ogni casella mostra un numero e lo
 * stesso numero significa sempre la stessa lettera. 3 lettere sono già
 * rivelate (le più frequenti nello schema). Si scrive una lettera per un
 * numero e quella lettera va in tutte le caselle con quel numero. Verifica
 * dice solo quante lettere sono giuste e quante sbagliate, senza rivelare
 * quali. I punti si guadagnano solo la prima volta che lo schema del giorno
 * viene risolto: 100 punti più un bonus di tempo fino a 50. Le partite
 * dell'archivio (un giorno passato) non assegnano punti e non toccano la serie.
 */
export const CryptogramGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-crittografato-${dateKey}`;
  const puzzle = useMemo(() => puzzleFor('medio', gameDate), [gameDate]);

  // Numeri: ogni lettera distinta dello schema ha un numero, assegnato per
  // prima apparizione leggendo lo schema riga per riga.
  const { letterToNum, numToLetter, numbers } = useMemo(() => {
    const l2n = new Map<string, number>();
    const n2l = new Map<number, string>();
    for (const row of puzzle.grid) {
      for (const ch of row) {
        if (ch === '#') continue;
        if (!l2n.has(ch)) {
          const n = l2n.size + 1;
          l2n.set(ch, n);
          n2l.set(n, ch);
        }
      }
    }
    return { letterToNum: l2n, numToLetter: n2l, numbers: [...n2l.keys()].sort((a, b) => a - b) };
  }, [puzzle]);

  // Le 3 lettere più frequenti nello schema sono già rivelate.
  const revealedNums = useMemo(() => {
    const counts = new Map<string, number>();
    for (const row of puzzle.grid) {
      for (const ch of row) {
        if (ch !== '#') counts.set(ch, (counts.get(ch) ?? 0) + 1);
      }
    }
    const top = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || (letterToNum.get(a[0]) ?? 0) - (letterToNum.get(b[0]) ?? 0))
      .slice(0, 3)
      .map(([ch]) => letterToNum.get(ch) as number);
    return new Set(top);
  }, [puzzle, letterToNum]);

  const saved = useMemo(() => loadDaily(storageKey, true), [storageKey]);
  const [key, setKey] = useState<Record<string, string>>(saved.key);
  const [status, setStatus] = useState<Status>(saved.status);
  const [startedAt, setStartedAt] = useState<number | null>(saved.startedAt);
  const [selected, setSelected] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    saved.status === 'won' ? 0 : null,
  );
  const [streak, setStreak] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const awardedRef = useRef(false);

  const elapsed = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;

  // Il timer scorre solo mentre si gioca e il cronometro è partito.
  useEffect(() => {
    if (status !== 'playing' || startedAt === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [status, startedAt]);

  // Il progresso del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ key, status, startedAt }));
    } catch {
      // ignore
    }
  }, [key, status, startedAt, storageKey]);

  // Vittoria: punti e serie, una sola volta al giorno. Le partite
  // dell'archivio non assegnano punti e non toccano la serie.
  useEffect(() => {
    if (status !== 'won' || awardedRef.current) return;
    awardedRef.current = true;
    if (!isToday) return;
    const minutes = Math.floor(elapsed / 60);
    const bonus = Math.max(0, 50 - minutes);
    const earned = addPoints('cruciverba-crittografato', 100 + bonus, dateKey);
    setPointsEarned(earned);
    setStreak(touchStreak(dateKey));
  }, [status, elapsed, dateKey, isToday]);

  // All'inizio seleziona il primo numero senza lettera (non rivelato).
  useEffect(() => {
    if (selected !== null) return;
    const first = numbers.find((n) => !revealedNums.has(n) && !key[String(n)]);
    if (first !== undefined) setSelected(first);
    // Solo al primo rendering.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isComplete = useCallback(
    (k: Record<string, string>): boolean => {
      for (const n of numbers) {
        if (revealedNums.has(n)) continue;
        const letter = k[String(n)];
        if (!letter || letter !== numToLetter.get(n)) return false;
      }
      return true;
    },
    [numbers, revealedNums, numToLetter],
  );

  const nextUnassigned = useCallback(
    (k: Record<string, string>, from: number): number | null => {
      const after = numbers.filter((n) => n > from && !revealedNums.has(n) && !k[String(n)]);
      if (after.length > 0) return after[0];
      const any = numbers.find((n) => !revealedNums.has(n) && !k[String(n)]);
      return any ?? null;
    },
    [numbers, revealedNums],
  );

  const assignLetter = useCallback(
    (raw: string) => {
      if (status !== 'playing' || selected === null) {
        if (status === 'playing') setMessage('Tocca una casella o un numero per scegliere dove scrivere.');
        return;
      }
      if (revealedNums.has(selected)) return;
      const ch = raw.toUpperCase();
      if (!/^[A-Z]$/.test(ch)) return;
      const usedBy = Object.entries(key).find(([, v]) => v === ch);
      if (usedBy && Number(usedBy[0]) !== selected) {
        setMessage(`La lettera ${ch} è già usata per il numero ${usedBy[0]}.`);
        return;
      }
      playTick();
      const next = { ...key, [String(selected)]: ch };
      setKey(next);
      setMessage(null);
      const at = startedAt ?? Date.now();
      if (startedAt === null) setStartedAt(at);
      if (isComplete(next)) {
        setStatus('won');
        playSuccess();
      } else {
        setSelected(nextUnassigned(next, selected));
      }
    },
    [status, selected, revealedNums, key, startedAt, isComplete, nextUnassigned],
  );

  const clearSelected = useCallback(() => {
    if (status !== 'playing' || selected === null || revealedNums.has(selected)) return;
    const next = { ...key };
    delete next[String(selected)];
    setKey(next);
    setMessage(null);
  }, [status, selected, revealedNums, key]);

  // Tastiera fisica: lettere per scrivere, Backspace per cancellare.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (/^[a-zA-Z]$/.test(e.key)) assignLetter(e.key);
      else if (e.key === 'Backspace') clearSelected();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [assignLetter, clearSelected]);

  const verify = () => {
    const assigned = numbers.filter((n) => !revealedNums.has(n) && key[String(n)]);
    if (assigned.length === 0) {
      setMessage('Scrivi prima una lettera per un numero.');
      return;
    }
    let right = 0;
    for (const n of assigned) {
      if (key[String(n)] === numToLetter.get(n)) right += 1;
    }
    const wrong = assigned.length - right;
    setMessage(
      `Tra le tue lettere: ${right} ${right === 1 ? 'giusta' : 'giuste'}, ${wrong} ${wrong === 1 ? 'sbagliata' : 'sbagliate'}.`,
    );
  };

  const cellLetter = (ch: string): { letter: string; revealed: boolean } | null => {
    if (ch === '#') return null;
    const num = letterToNum.get(ch) as number;
    if (revealedNums.has(num)) return { letter: ch, revealed: true };
    const assigned = key[String(num)];
    return assigned ? { letter: assigned, revealed: false } : { letter: '', revealed: false };
  };

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Cruciverba crittografato</p>
      <p className="mt-1 text-sm text-ink-2">
        Lo stesso schema del cruciverba del giorno, ma senza definizioni: ogni numero è una
        lettera. {numbers.length} numeri da scoprire, 3 lettere già rivelate.
      </p>
      <p className="tnum mt-2 text-sm text-ink-2">
        {`Tempo: ${formatTime(elapsed)}`}
      </p>

      <div
        className="mt-3 grid gap-px overflow-hidden rounded-md border border-ink/20 bg-ink/25 shadow-sm"
        style={{ gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))` }}
        role="grid"
        aria-label="Schema crittografato"
      >
        {puzzle.grid.map((row, r) =>
          row.split('').map((ch, c) => {
            if (ch === '#') {
              return <div key={`${r}-${c}`} className="aspect-square bg-ink" />;
            }
            const num = letterToNum.get(ch) as number;
            const cell = cellLetter(ch);
            const isSelected = selected === num && !revealedNums.has(num);
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => {
                  if (!revealedNums.has(num) && status === 'playing') {
                    setSelected(num);
                    setMessage(null);
                  }
                }}
                aria-label={`Casella numero ${num}${cell?.letter ? `, lettera ${cell.letter}` : ''}`}
                className={`relative aspect-square bg-white ${
                  isSelected ? 'outline outline-2 outline-accent -outline-offset-2' : ''
                }`}
              >
                <span className="tnum absolute left-[2px] top-0 text-[9px] leading-none text-ink-2">
                  {num}
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center pt-1 font-display text-lg font-semibold ${
                    cell?.revealed ? 'text-correct' : 'text-ink'
                  }`}
                >
                  {cell?.letter ?? ''}
                </span>
              </button>
            );
          }),
        )}
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-ink">La chiave</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Chiave numeri lettere">
          {numbers.map((n) => {
            const revealed = revealedNums.has(n);
            const letter = revealed ? numToLetter.get(n) : key[String(n)];
            return (
              <button
                key={n}
                type="button"
                disabled={revealed || status !== 'playing'}
                onClick={() => {
                  setSelected(n);
                  setMessage(null);
                }}
                aria-label={`Numero ${n}${letter ? `, lettera ${letter}` : ''}`}
                className={`flex h-11 w-9 flex-col items-center justify-center rounded-lg border text-center ${
                  selected === n && !revealed
                    ? 'border-accent bg-accent/10'
                    : 'border-ink/15 bg-surface'
                }`}
              >
                <span className="tnum text-[10px] leading-none text-ink-2">{n}</span>
                <span
                  className={`text-base font-semibold leading-tight ${
                    revealed ? 'text-correct' : 'text-ink'
                  }`}
                >
                  {letter ?? ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {status === 'playing' && (
        <div className="mt-4 hidden space-y-1.5 pointer-coarse:block" role="group" aria-label="Tastiera">
          {KEY_ROWS.map((row) => (
            <div key={row} className="flex gap-1.5">
              {row.split('').map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => assignLetter(ch)}
                  aria-label={`Lettera ${ch}`}
                  className="h-11 flex-1 rounded-lg border border-ink/15 bg-surface text-base font-medium text-ink hover:bg-raised"
                >
                  {ch}
                </button>
              ))}
            </div>
          ))}
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={verify}
              className="h-11 flex-1 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-dark"
            >
              Verifica
            </button>
            <button
              type="button"
              onClick={clearSelected}
              aria-label="Cancella la lettera del numero scelto"
              className="flex h-11 w-14 items-center justify-center rounded-lg border border-ink/15 bg-surface text-ink hover:bg-raised"
            >
              <Delete size={20} />
            </button>
          </div>
        </div>
      )}

      {message && (
        <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
          {message}
        </p>
      )}

      {status === 'won' && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Cruciverba risolto!</p>
          <p className="mt-1 text-sm text-ink-2">
            Hai decifrato lo schema in{' '}
            <span className="tnum text-ink">{formatTime(elapsed)}</span>.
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
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per il cruciverba crittografato.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="cruciverba-crittografato"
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
            {isToday ? 'Domani un nuovo schema crittografato.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        Verifica dice solo quante lettere sono giuste e quante sbagliate, senza dire quali.
        Le lettere verdi sono già rivelate e non si possono cambiare.
      </p>
    </div>
  );
};
