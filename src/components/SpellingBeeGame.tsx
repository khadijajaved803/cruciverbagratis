import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Delete, Shuffle } from 'lucide-react';
import {
  pickDailySevenLetterSet,
  seededShuffle,
  todayStr,
  touchStreak,
} from '../lib/dailyGame';
import { mulberry32 } from '../lib/wordSearch';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MIN_LEN = 4;

interface FoundWord {
  word: string;
  points: number;
  pangram: boolean;
}

interface SavedDaily {
  found: string[];
}

function loadDaily(key: string): SavedDaily {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const s = JSON.parse(raw) as Partial<SavedDaily>;
      return {
        found: Array.isArray(s.found) ? s.found.filter((w) => /^[A-Z]{4,}$/.test(w)) : [],
      };
    }
  } catch {
    // ignore
  }
  return { found: [] };
}

/** Punti in gioco di una parola: la sua lunghezza, più 7 se è un pangramma
 *  (usa tutte e 7 le lettere). */
function wordPoints(word: string, letters: string): number {
  const pangram = new Set(word.split('')).size === letters.length;
  return word.length + (pangram ? 7 : 0);
}

function isPangram(word: string, letters: string): boolean {
  return new Set(word.split('')).size === letters.length;
}

/**
 * Sette lettere: con 7 lettere (una centrale obbligatoria) forma parole
 * italiane di almeno 4 lettere. Le parole devono usare solo quelle 7
 * lettere e contenere sempre la lettera centrale. Il traguardo del giorno
 * è un punteggio in gioco da raggiungere; chi lo raggiunge guadagna punti
 * del sito (100 più 1 per ogni punto in gioco sopra il traguardo, fino a
 * 50 di bonus), una sola volta al giorno. Dopo il traguardo si può
 * continuare a giocare per divertimento, senza altri punti del sito.
 * Le partite dell'archivio (un giorno passato) non assegnano punti e non
 * toccano la serie.
 */
export const SpellingBeeGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-sette-${dateKey}`;
  const set = useMemo(() => pickDailySevenLetterSet(gameDate), [gameDate]);
  const letters = set.letters;
  const centre = set.centre;

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [dictSize, setDictSize] = useState(0);
  const validRef = useRef<Set<string> | null>(null);
  const [found, setFound] = useState<FoundWord[]>(() => {
    const saved = loadDaily(storageKey);
    const mapped = saved.found.map((w) => ({
      word: w,
      points: wordPoints(w, letters),
      pangram: isPangram(w, letters),
    }));
    // Regola (solo al caricamento della pagina): se il traguardo era già
    // raggiunto nel salvataggio, non si mostra la partita come già fatta
    // ma si ricomincia da zero, rigiocabile senza punti (la dedupe di
    // addPoints copre la rivincita). Sotto il traguardo le parole trovate
    // si ripristinano come prima.
    if (mapped.reduce((s, f) => s + f.points, 0) >= set.target) {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // ignore
      }
      return [];
    }
    return mapped;
  });
  const [current, setCurrent] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [reached, setReached] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [streak, setStreak] = useState<number | null>(null);
  const awardedRef = useRef(false);
  // Le 6 lettere esterne, mescolate con il seme del giorno (la centrale resta
  // al centro). "Mescola" le rimescola ancora.
  const [outerOrder, setOuterOrder] = useState<string[]>(() => {
    const outer = letters.split('').filter((ch) => ch !== centre);
    const rng = mulberry32(
      parseInt(dateKey.replace(/-/g, ''), 10) || 20261206,
    );
    return seededShuffle(outer, rng);
  });

  const score = useMemo(() => found.reduce((s, f) => s + f.points, 0), [found]);
  const foundSet = useMemo(() => new Set(found.map((f) => f.word)), [found]);

  // Il dizionario (60.350 parole) si carica solo all'apertura del gioco,
  // come il risolutore: la pagina resta veloce e il gioco verifica le parole
  // contro il dizionario vero.
  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    const load = async () => {
      try {
        const res = await fetch('/wordlist-it.txt');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        const words = text.split('\n').map((w) => w.trim()).filter(Boolean);
        if (cancelled) return;
        const setLetters = new Set(letters.split(''));
        const valid = new Set<string>();
        for (const w of words) {
          if (w.length < MIN_LEN) continue;
          if (!w.includes(centre)) continue;
          let ok = true;
          for (const ch of w) {
            if (!setLetters.has(ch)) {
              ok = false;
              break;
            }
          }
          if (ok) valid.add(w);
        }
        validRef.current = valid;
        setDictSize(words.length);
        setStatus('ready');
      } catch {
        if (cancelled) return;
        // Il dizionario è un file statico servito con il sito: se il
        // caricamento fallisce è quasi sempre una connessione lenta, quindi
        // si aspetta qualche secondo prima di mostrare l'errore (e nel
        // prerender resta lo stato di caricamento).
        timer = window.setTimeout(() => {
          if (!cancelled) setStatus('error');
        }, 2000);
      }
    };
    void load();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [letters, centre]);

  // Le parole trovate si salvano in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ found: found.map((f) => f.word) }));
    } catch {
      // ignore
    }
  }, [found, storageKey]);

  // Traguardo raggiunto: punti del sito e serie, una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti e non toccano la serie,
  // ma il traguardo si mostra lo stesso.
  useEffect(() => {
    if (score < set.target || awardedRef.current) return;
    awardedRef.current = true;
    if (isToday) {
      const bonus = Math.min(50, score - set.target);
      const earned = addPoints('sette-lettere', 100 + bonus, dateKey);
      setPointsEarned(earned);
      setStreak(touchStreak(dateKey));
    }
    setReached(true);
    setShowPanel(true);
    playSuccess();
  }, [score, set.target, dateKey, isToday]);

  // Se il traguardo era già stato raggiunto in una visita precedente, non si
  // riassegnano punti: si mostra solo che il traguardo di oggi è già fatto.
  useEffect(() => {
    if (score >= set.target) setReached(true);
    // Solo al primo rendering: lo stato iniziale di found viene dal salvataggio.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typeLetter = useCallback(
    (raw: string) => {
      const ch = raw.toUpperCase();
      if (!/^[A-Z]$/.test(ch) || status !== 'ready' || !letters.includes(ch)) return;
      playTick();
      setCurrent((prev) => prev + ch);
      setMessage(null);
    },
    [status, letters],
  );

  const backspace = useCallback(() => {
    setCurrent((prev) => prev.slice(0, -1));
  }, []);

  const shuffleOuter = useCallback(() => {
    playTick();
    setOuterOrder((prev) => seededShuffle(prev, Math.random));
  }, []);

  const submit = useCallback(() => {
    if (status !== 'ready') return;
    const word = current.toUpperCase();
    if (word.length < MIN_LEN) {
      setMessage(`La parola deve avere almeno ${MIN_LEN} lettere.`);
      return;
    }
    if (!word.includes(centre)) {
      setMessage(`La parola deve contenere la lettera centrale ${centre}.`);
      return;
    }
    if (foundSet.has(word)) {
      setMessage('Parola già trovata.');
      return;
    }
    const valid = validRef.current;
    if (!valid || !valid.has(word)) {
      setMessage('Non è una parola italiana con queste lettere.');
      return;
    }
    const pangram = isPangram(word, letters);
    const pts = wordPoints(word, letters);
    playTick();
    if (pangram) playSuccess();
    setFound((prev) => [...prev, { word, points: pts, pangram }]);
    setCurrent('');
    setMessage(
      pangram ? `Pangramma! ${word} usa tutte e 7 le lettere: +${pts} punti.` : null,
    );
  }, [status, current, centre, foundSet, letters]);

  // Tastiera fisica: lettere, Backspace, Invio per inviare, Spazio per mescolare.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (/^[a-zA-Z]$/.test(e.key)) typeLetter(e.key);
      else if (e.key === 'Backspace') backspace();
      else if (e.key === 'Enter') submit();
      else if (e.key === ' ') {
        e.preventDefault();
        shuffleOuter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [typeLetter, backspace, submit, shuffleOuter]);

  // Le 7 lettere in alveare: due sopra, tre al centro (la centrale al centro),
  // due sotto. La centrale ha lo sfondo dell'accento.
  const top = outerOrder.slice(0, 2);
  const mid = [outerOrder[2], centre, outerOrder[3]];
  const bottom = outerOrder.slice(4, 6);

  const letterButton = (ch: string, isCentre: boolean) => (
    <button
      key={ch}
      type="button"
      onClick={() => typeLetter(ch)}
      disabled={status !== 'ready'}
      aria-label={`Lettera ${ch}${isCentre ? ' (centrale)' : ''}`}
      className={`flex h-14 w-14 items-center justify-center rounded-full text-xl font-semibold shadow-sm transition hover:brightness-95 disabled:opacity-60 ${
        isCentre ? 'bg-accent text-white' : 'border border-ink/15 bg-surface text-ink'
      }`}
    >
      {ch}
    </button>
  );

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Sette lettere</p>
      <p className="mt-1 text-sm text-ink-2">
        Forma parole italiane di almeno 4 lettere con queste 7 lettere. Ogni parola deve
        contenere la lettera centrale{' '}
        <strong className="text-ink">{centre}</strong>. Traguardo del giorno:{' '}
        <span className="tnum font-medium text-ink">{set.target} punti</span>.
      </p>

      {status === 'loading' && (
        <p className="mt-6 text-center text-sm text-ink-2">Caricamento del dizionario…</p>
      )}
      {status === 'error' && (
        <p className="mt-6 text-center text-sm text-accent">
          Il dizionario non si è caricato. Controlla la connessione e ricarica la pagina.
        </p>
      )}

      {status === 'ready' && (
        <>
          <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-ink-2">Punteggio</p>
              <p className="tnum text-sm text-ink-2">
                {`${found.length} ${found.length === 1 ? 'parola' : 'parole'} trovate su ${set.wordCount} trovabili`}
              </p>
            </div>
            <p className="tnum mt-1 font-display text-3xl font-semibold text-ink">
              {score.toLocaleString('it-IT')}
              <span className="ml-2 text-base font-medium text-ink-2">
                / {set.target.toLocaleString('it-IT')}
              </span>
            </p>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-raised"
              role="progressbar"
              aria-valuenow={Math.min(100, Math.round((score / set.target) * 100))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso verso il traguardo"
            >
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${Math.min(100, (score / set.target) * 100)}%` }}
              />
            </div>
            {reached && (
              <p className="mt-2 text-sm font-medium text-correct">
                Traguardo del giorno raggiunto!
              </p>
            )}
          </div>

          <div className="mt-5 flex min-h-[44px] flex-wrap items-center justify-center gap-1" aria-label="Parola in corso">
            {current ? (
              current.split('').map((ch, i) => (
                <span
                  key={i}
                  className={`flex h-11 w-9 items-center justify-center rounded-lg border text-xl font-semibold uppercase ${
                    ch === centre
                      ? 'border-accent/50 bg-accent/10 text-accent'
                      : 'border-ink/20 bg-surface text-ink'
                  }`}
                >
                  {ch}
                </span>
              ))
            ) : (
              <p className="text-sm text-ink-3">Tocca le lettere per formare una parola.</p>
            )}
          </div>

          <div className="mt-4 flex flex-col items-center gap-2" role="group" aria-label="Lettere del giorno">
            <div className="flex gap-2">{top.map((ch) => letterButton(ch, false))}</div>
            <div className="flex gap-2">{mid.map((ch) => letterButton(ch, ch === centre))}</div>
            <div className="flex gap-2">{bottom.map((ch) => letterButton(ch, false))}</div>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={submit}
              disabled={current.length === 0}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
            >
              Invia
            </button>
            <button
              type="button"
              onClick={backspace}
              aria-label="Cancella una lettera"
              className="flex items-center justify-center rounded-lg border border-ink/15 bg-surface px-3 py-2.5 text-ink hover:bg-raised"
            >
              <Delete size={18} />
            </button>
            <button
              type="button"
              onClick={shuffleOuter}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-4 py-2.5 text-sm text-ink hover:bg-raised"
            >
              <Shuffle size={16} /> Mescola
            </button>
          </div>

          {message && (
            <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
              {message}
            </p>
          )}

          {found.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-medium text-ink">Parole trovate</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {[...found].reverse().map((f) => (
                  <li
                    key={f.word}
                    className={`tnum rounded-full border px-3 py-1 text-sm ${
                      f.pangram
                        ? 'border-accent/50 bg-accent/10 font-medium text-accent'
                        : 'border-ink/20 bg-paper text-ink'
                    }`}
                    title={f.pangram ? 'Pangramma: usa tutte e 7 le lettere' : undefined}
                  >
                    {f.word} · {f.points}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {showPanel && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Traguardo raggiunto!</p>
          <p className="mt-1 text-sm text-ink-2">
            Hai raggiunto {set.target} punti in gioco con{' '}
            <span className="tnum text-ink">{found.length}</span>{' '}
            {found.length === 1 ? 'parola' : 'parole'}.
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
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per sette lettere.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="sette-lettere"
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
          <p className="mt-1 text-sm text-ink-2">
            Puoi continuare a giocare per divertimento: le altre parole non danno altri punti
            del sito oggi.
          </p>
          <button
            type="button"
            onClick={() => setShowPanel(false)}
            className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Continua a giocare
          </button>
        </div>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        Una parola di 4 lettere vale 4 punti, una di 5 lettere vale 5 punti, e così via. Una
        parola che usa tutte e 7 le lettere (pangramma) vale 7 punti in più. Dizionario:{' '}
        <a
          href="https://github.com/napolux/paroleitaliane"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          paroleitaliane
        </a>{' '}
        di napolux, licenza MIT.
      </p>
    </div>
  );
};
