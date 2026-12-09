import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { normalizeWord, pickDailyIndiziSet } from '../lib/dailyBatch2';
import { dateSeed, seededShuffle, todayStr } from '../lib/dailyGame';
import { mulberry32 } from '../lib/wordSearch';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MAX_TRIES = 3;

type Phase = 'pairs' | 'guess' | 'done' | 'closed';

interface SavedIndizi {
  picks: (boolean | null)[];
  pair: number;
  revealed: boolean;
  triesLeft: number;
  guesses: string[];
  phase: Phase;
}

function loadDaily(key: string, resetIfFinished = false): SavedIndizi {
  const empty: SavedIndizi = {
    picks: Array<boolean | null>(5).fill(null),
    pair: 0,
    revealed: false,
    triesLeft: MAX_TRIES,
    guesses: [],
    phase: 'pairs',
  };
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const s = JSON.parse(raw) as Partial<SavedIndizi>;
    const saved: SavedIndizi = {
      picks: Array.isArray(s.picks)
        ? Array.from({ length: 5 }, (_, i) => (s.picks?.[i] === true ? true : s.picks?.[i] === false ? false : null))
        : empty.picks,
      pair: typeof s.pair === 'number' && s.pair >= 0 && s.pair < 5 ? s.pair : 0,
      revealed: s.revealed === true,
      triesLeft:
        typeof s.triesLeft === 'number' && s.triesLeft >= 0 && s.triesLeft <= MAX_TRIES
          ? s.triesLeft
          : MAX_TRIES,
      guesses: Array.isArray(s.guesses) ? s.guesses.filter((g) => typeof g === 'string') : [],
      phase:
        s.phase === 'guess' || s.phase === 'done' || s.phase === 'closed' ? s.phase : 'pairs',
    };
    // Regola (solo al caricamento della pagina, resetIfFinished): una
    // partita già chiusa (parola indovinata oppure tentativi finiti) non
    // si mostra come già fatta, ma si ricomincia da zero, rigiocabile
    // senza punti: i punti della partita chiusa sono già stati assegnati
    // (anche con i tentativi finiti si prendono i punti delle coppie), e
    // la dedupe di addPoints copre la rivincita. Una partita incompleta
    // si ripristina come prima.
    if (resetIfFinished && (saved.phase === 'done' || saved.phase === 'closed')) {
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

/**
 * Cinque indizi: 5 coppie di parole, una alla volta. In ogni coppia si
 * sceglie la parola che si lega alla parola nascosta; dopo la scelta la
 * parola giusta viene mostrata comunque, con la sua espressione. Con le
 * 5 parole giuste si hanno 3 tentativi per indovinare la parola nascosta.
 * Punti: 20 per ogni coppia indovinata, più 100 se si trova la parola
 * nascosta entro i 3 tentativi. Se i 3 tentativi finiscono, la partita si
 * chiude e la parola nascosta viene rivelata con le 5 espressioni. I punti
 * si guadagnano solo la prima volta che si chiude il gioco di oggi.
 */
export const CinqueIndiziGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-cinque-${dateKey}`;
  const set = useMemo(() => pickDailyIndiziSet(gameDate), [gameDate]);

  // L'ordine delle due parole in ogni coppia è fisso per la data, così
  // tutti vedono la stessa coppia nello stesso giorno.
  const pairOptions = useMemo(
    () =>
      set.clues.map((clue, i) => {
        const rng = mulberry32(dateSeed(dateKey, `cinque-indizi-${i}`));
        return seededShuffle([clue.correct, clue.decoy], rng);
      }),
    [set, dateKey],
  );

  const initial = useMemo(() => loadDaily(storageKey, true), [storageKey]);
  const [picks, setPicks] = useState<(boolean | null)[]>(initial.picks);
  const [pair, setPair] = useState(initial.pair);
  const [revealed, setRevealed] = useState(initial.revealed);
  const [triesLeft, setTriesLeft] = useState(initial.triesLeft);
  const [guesses, setGuesses] = useState<string[]>(initial.guesses);
  const [phase, setPhase] = useState<Phase>(initial.phase);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    initial.phase === 'done' || initial.phase === 'closed' ? 0 : null,
  );
  const awardedRef = useRef(false);

  // La partita del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ picks, pair, revealed, triesLeft, guesses, phase }),
      );
    } catch {
      // ignore
    }
  }, [picks, pair, revealed, triesLeft, guesses, phase, storageKey]);

  const correctCount = picks.filter((p) => p === true).length;
  const totalPoints = correctCount * 20 + (phase === 'done' ? 100 : 0);
  const finished = phase === 'done' || phase === 'closed';

  // Partita chiusa con il gioco di oggi: punti una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti.
  useEffect(() => {
    if (!finished || awardedRef.current) return;
    awardedRef.current = true;
    if (!isToday) return;
    const earned = addPoints('cinque-indizi', totalPoints, dateKey);
    setPointsEarned(earned);
  }, [finished, totalPoints, dateKey, isToday]);

  const clue = set.clues[pair];

  const pick = (word: string) => {
    if (revealed || phase !== 'pairs') return;
    const ok = word === clue.correct;
    if (ok) playSuccess();
    else playTick();
    setPicks((prev) => prev.map((v, j) => (j === pair ? ok : v)));
    setRevealed(true);
    setMessage(null);
  };

  const next = () => {
    if (pair < 4) {
      setPair(pair + 1);
      setRevealed(false);
    } else {
      setPhase('guess');
    }
    setMessage(null);
  };

  const submitGuess = () => {
    if (phase !== 'guess') return;
    const typed = normalizeWord(guess);
    if (!typed) {
      setMessage('Scrivi una parola.');
      return;
    }
    if (typed === set.hidden) {
      playSuccess();
      setPhase('done');
      setMessage(null);
      return;
    }
    const left = triesLeft - 1;
    setGuesses((prev) => [...prev, typed]);
    setTriesLeft(left);
    setGuess('');
    playTick();
    if (left <= 0) {
      setPhase('closed');
      setMessage(null);
    } else {
      setMessage(`Non è quella. Ti ${left === 1 ? 'resta 1 tentativo' : `restano ${left} tentativi`}.`);
    }
  };

  return (
    <div className="mx-auto max-w-[560px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Cinque indizi</p>
      <p className="mt-1 text-sm text-ink-2">
        Cinque indizi, una parola nascosta: in ogni coppia scegli la parola che si lega alla
        parola nascosta, poi indovinala in 3 tentativi.
      </p>

      {phase === 'pairs' && (
        <div className="mt-4">
          <p className="tnum text-sm font-medium text-ink">
            Indizio {pair + 1} di 5
            {' · '}Coppie indovinate: {correctCount} di 5
          </p>
          <div className="mt-3 rounded-xl border border-ink/15 bg-surface p-4">
            <p className="text-sm text-ink-2">
              Quale di queste due parole si lega alla parola nascosta?
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {pairOptions[pair].map((word) => {
                const isCorrect = word === clue.correct;
                const picked = revealed && picks[pair] !== null && isCorrect === picks[pair] && word === (picks[pair] ? clue.correct : clue.decoy);
                const showCorrect = revealed && isCorrect;
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => pick(word)}
                    disabled={revealed}
                    aria-pressed={picked}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 font-display text-lg font-semibold ${
                      showCorrect
                        ? 'border-correct/50 bg-correct/10 text-ink'
                        : revealed && picked
                          ? 'border-accent/50 bg-accent/10 text-ink'
                          : 'border-ink/15 bg-raised text-ink hover:border-ink/30'
                    }`}
                  >
                    {/* Il Check resta sempre nel DOM e si nasconde con una
                      classe: con Google Translate attivo inserire e
                      rimuovere l'icona davanti al testo (nodo avvolto da
                      Translate) farebbe crollare React con
                      insertBefore/NotFoundError. */}
                    <Check size={18} className={showCorrect ? 'text-correct' : 'hidden'} />
                    {word}
                  </button>
                );
              })}
            </div>
            {revealed && (
              <div className="mt-3 rounded-lg border border-ink/15 bg-raised p-3">
                <p className="text-sm text-ink-2">
                  {picks[pair] === true
                    ? 'Giusto! '
                    : 'Non era quella. '}
                  La parola che si lega alla parola nascosta è{' '}
                  <strong className="text-ink">{clue.correct}</strong>: {clue.phrase}.
                </p>
                <button
                  type="button"
                  onClick={next}
                  className="mt-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
                >
                  {pair < 4 ? 'Prossimo indizio' : 'Indovina la parola nascosta'}
                </button>
              </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Indizi completati">
            {set.clues.map((c, i) => (
              <span
                key={i}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  picks[i] === true
                    ? 'bg-correct/15 text-correct'
                    : picks[i] === false
                      ? 'bg-accent/10 text-accent'
                      : i === pair
                        ? 'bg-ink text-paper'
                        : 'bg-raised text-ink-3'
                }`}
              >
                {picks[i] === null ? `Indizio ${i + 1}` : c.correct}
              </span>
            ))}
          </div>
        </div>
      )}

      {phase === 'guess' && (
        <div className="mt-4 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Indovina la parola nascosta</p>
          <p className="mt-1 text-sm text-ink-2">
            Hai trovato {correctCount} parole giuste su 5. Queste sono le 5 parole che si legano
            alla parola nascosta:
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {set.clues.map((c, i) => (
              <li key={i} className="rounded-full bg-raised px-3 py-1 text-sm font-medium text-ink">
                {c.correct}
              </li>
            ))}
          </ul>
          <p className="tnum mt-3 text-sm text-ink-2">
            Tentativi rimasti: <span className="font-medium text-ink">{triesLeft} di {MAX_TRIES}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              type="text"
              value={guess}
              onChange={(e) => {
                setGuess(e.target.value.toUpperCase());
                setMessage(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitGuess();
              }}
              placeholder="La parola nascosta"
              aria-label="La parola nascosta"
              autoCapitalize="characters"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-ink/20 bg-surface px-3 py-2 text-base uppercase text-ink"
            />
            <button
              type="button"
              onClick={submitGuess}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
            >
              Prova
            </button>
          </div>
          {guesses.length > 0 && (
            <p className="mt-2 text-sm text-ink-2">
              Tentativi già fatti: {guesses.join(', ')}.
            </p>
          )}
          {message && (
            <p className="mt-2 text-sm font-medium text-accent" role="alert">
              {message}
            </p>
          )}
        </div>
      )}

      {finished && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">
            {phase === 'done' ? 'Parola nascosta trovata!' : 'Tentativi finiti'}
          </p>
          <p className="mt-1 text-sm text-ink-2">
            La parola nascosta era{' '}
            <strong className="text-ink">{set.hidden}</strong>. Hai indovinato{' '}
            <span className="tnum font-medium text-ink">{correctCount} coppie su 5</span>
            {phase === 'done' ? ' e la parola nascosta.' : '.'}
          </p>
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>
              {' '}({correctCount * 20} per le coppie{phase === 'done' ? ', 100 per la parola nascosta' : ''}).
            </p>
          )}
          {isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per cinque indizi.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="cinque-indizi"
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
            <p className="text-sm font-medium text-ink">Le 5 espressioni spiegate</p>
            <ol className="mt-2 space-y-1.5">
              {set.clues.map((c, i) => (
                <li key={i} className="text-sm leading-relaxed text-ink-2">
                  <span className="tnum font-medium text-ink">{i + 1}.</span>{' '}
                  <span className="font-medium text-ink">{c.correct}</span>
                  {' + '}{set.hidden}{' = '}{c.phrase}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            {isToday ? 'Domani cinque nuovi indizi.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      {message && phase === 'pairs' && (
        <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
          {message}
        </p>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        20 punti per ogni coppia indovinata, 100 punti se trovi la parola nascosta entro 3
        tentativi. La parola giusta di ogni coppia viene mostrata comunque, con la sua
        espressione. Gli accenti non contano.
      </p>
    </div>
  );
};
