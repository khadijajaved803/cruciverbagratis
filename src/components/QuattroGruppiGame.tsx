import React, { useEffect, useMemo, useRef, useState } from 'react';
import { pickDailyGruppiSet } from '../lib/dailyBatch2';
import { todayStr } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

const MAX_MISTAKES = 4;
const RAINBOW_BONUS = 100;
const GROUP_POINTS = 25;

// Il colore appare solo dopo che il gruppo è trovato: giallo il più
// facile, poi verde, blu e viola il più difficile.
const GROUP_COLORS: Record<number, { bg: string; fg: string }> = {
  1: { bg: '#FACC15', fg: '#1C1A17' },
  2: { bg: '#22C55E', fg: '#FFFFFF' },
  3: { bg: '#3B82F6', fg: '#FFFFFF' },
  4: { bg: '#A855F7', fg: '#FFFFFF' },
};

const DIFFICULTY_LABEL: Record<number, string> = {
  1: 'Facile',
  2: 'Medio',
  3: 'Difficile',
  4: 'Molto difficile',
};

type Status = 'playing' | 'done' | 'closed';

interface SavedGruppi {
  found: number[];
  selected: string[];
  mistakes: number;
  status: Status;
}

function loadDaily(key: string, resetIfFinished = false): SavedGruppi {
  const empty: SavedGruppi = { found: [], selected: [], mistakes: 0, status: 'playing' };
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const s = JSON.parse(raw) as Partial<SavedGruppi>;
    const saved: SavedGruppi = {
      found: Array.isArray(s.found)
        ? s.found.filter((n) => typeof n === 'number' && n >= 0 && n < 4)
        : [],
      selected: Array.isArray(s.selected) ? s.selected.filter((w) => typeof w === 'string') : [],
      mistakes:
        typeof s.mistakes === 'number' && s.mistakes >= 0 && s.mistakes <= MAX_MISTAKES
          ? s.mistakes
          : 0,
      status: s.status === 'done' || s.status === 'closed' ? s.status : 'playing',
    };
    // Regola (solo al caricamento della pagina, resetIfFinished): una
    // partita già chiusa (tutti i gruppi trovati oppure errori finiti)
    // non si mostra come già fatta, ma si ricomincia da zero, rigiocabile
    // senza punti: i punti della partita chiusa sono già stati assegnati
    // (anche con gli errori finiti si prendono i punti dei gruppi
    // trovati), e la dedupe di addPoints copre la rivincita. Una partita
    // incompleta si ripristina come prima.
    if (resetIfFinished && (saved.status === 'done' || saved.status === 'closed')) {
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

function sameSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((w, i) => w === sortedB[i]);
}

/**
 * Quattro gruppi: 16 parole in una griglia, da dividere in 4 gruppi di 4
 * parole con lo stesso legame. Si scelgono 4 parole e si conferma il
 * gruppo: un gruppo giusto sale in alto con il suo nome e il suo colore,
 * una scelta sbagliata usa uno dei 4 errori. Al quarto errore la partita
 * si chiude e i gruppi restanti vengono rivelati. La trappola è un gruppo
 * che sembra vero ma non lo è: confermarla conta come un errore come gli
 * altri. Punti: 25 per ogni gruppo giusto, più 100 di bonus arcobaleno
 * solo se i 4 gruppi si trovano in ordine di difficoltà (1, 2, 3, 4).
 * I punti si guadagnano solo la prima volta che si chiude il gioco di oggi.
 */
export const QuattroGruppiGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const storageKey = `cg-quattro-${dateKey}`;
  const { set, words } = useMemo(() => pickDailyGruppiSet(gameDate), [gameDate]);
  const trapWords = useMemo(() => set.groups.map((g) => g.trap), [set]);

  const initial = useMemo(() => loadDaily(storageKey, true), [storageKey]);
  const [found, setFound] = useState<number[]>(initial.found);
  const [selected, setSelected] = useState<string[]>(initial.selected);
  const [mistakes, setMistakes] = useState(initial.mistakes);
  const [status, setStatus] = useState<Status>(initial.status);
  const [message, setMessage] = useState<string | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(() =>
    initial.status === 'done' || initial.status === 'closed' ? 0 : null,
  );
  const awardedRef = useRef(false);

  // La partita del giorno si salva in questo browser, nessun account.
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ found, selected, mistakes, status }),
      );
    } catch {
      // ignore
    }
  }, [found, selected, mistakes, status, storageKey]);

  const finished = status === 'done' || status === 'closed';
  const foundGroups = found.map((i) => set.groups[i]);
  const foundWords = new Set(foundGroups.flatMap((g) => g.words));
  const remainingWords = words.filter((w) => !foundWords.has(w));
  const rainbow =
    found.length === 4 &&
    found.map((i) => set.groups[i].difficulty).join(',') === '1,2,3,4';
  const totalPoints = found.length * GROUP_POINTS + (rainbow ? RAINBOW_BONUS : 0);

  // Partita chiusa con il gioco di oggi: punti una sola volta al giorno.
  // Le partite dell'archivio non assegnano punti.
  useEffect(() => {
    if (!finished || awardedRef.current) return;
    awardedRef.current = true;
    if (!isToday) return;
    const earned = addPoints('quattro-gruppi', totalPoints, dateKey);
    setPointsEarned(earned);
  }, [finished, totalPoints, dateKey, isToday]);

  const toggle = (word: string) => {
    if (status !== 'playing') return;
    playTick();
    setSelected((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : prev.length < 4 ? [...prev, word] : prev,
    );
    setMessage(null);
  };

  const confirm = () => {
    if (status !== 'playing' || selected.length !== 4) return;
    const groupIdx = set.groups.findIndex(
      (g) => !found.includes(set.groups.indexOf(g)) && sameSet(selected, g.words),
    );
    if (groupIdx >= 0) {
      playSuccess();
      const nextFound = [...found, groupIdx];
      setFound(nextFound);
      setSelected([]);
      const group = set.groups[groupIdx];
      setMessage(`Gruppo trovato: ${group.name}.`);
      if (nextFound.length === 4) setStatus('done');
      return;
    }
    playTick();
    const nextMistakes = mistakes + 1;
    setMistakes(nextMistakes);
    setSelected([]);
    if (sameSet(selected, trapWords)) {
      setMessage('Era la trappola! Quelle 4 parole sembrano un gruppo, ma non lo sono.');
    } else {
      setMessage('Non è un gruppo. Riprova.');
    }
    if (nextMistakes >= MAX_MISTAKES) setStatus('closed');
  };

  return (
    <div className="mx-auto max-w-[640px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">Quattro gruppi</p>
      <p className="mt-1 text-sm text-ink-2">
        Sedici parole, quattro gruppi da quattro: trova il legame di ogni gruppo. Seleziona 4
        parole e conferma il gruppo.
      </p>
      <p className="tnum mt-2 text-sm text-ink-2">
        Gruppi trovati: <span className="font-medium text-ink">{found.length} di 4</span>
        {' · '}Errori: <span className="font-medium text-ink">{mistakes} di {MAX_MISTAKES}</span>
      </p>
      <div className="mt-1 flex gap-1.5" aria-label={`Errori: ${mistakes} di ${MAX_MISTAKES}`}>
        {Array.from({ length: MAX_MISTAKES }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full ${i < mistakes ? 'bg-accent' : 'bg-ink/15'}`}
          />
        ))}
      </div>

      {foundGroups.length > 0 && (
        <div className="mt-4 space-y-2" aria-label="Gruppi trovati">
          {foundGroups.map((group) => {
            const color = GROUP_COLORS[group.difficulty];
            return (
              <div
                key={group.name}
                className="rounded-xl px-4 py-3"
                style={{ backgroundColor: color.bg, color: color.fg }}
              >
                <p className="font-display text-base font-semibold">
                  {group.name}{' '}
                  <span className="text-xs font-normal opacity-80">
                    ({DIFFICULTY_LABEL[group.difficulty]})
                  </span>
                </p>
                <p className="mt-0.5 text-sm font-medium">{group.words.join(' · ')}</p>
              </div>
            );
          })}
        </div>
      )}

      {status === 'playing' && remainingWords.length > 0 && (
        <div className="mt-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Parole da dividere in gruppi">
            {remainingWords.map((word) => {
              const isSelected = selected.includes(word);
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => toggle(word)}
                  aria-pressed={isSelected}
                  className={`rounded-xl border px-2 py-3 font-display text-sm font-semibold sm:text-base ${
                    isSelected
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/15 bg-surface text-ink hover:border-ink/30'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-ink-2">
              Selezionate: <span className="tnum font-medium text-ink">{selected.length} di 4</span>
            </p>
            <button
              type="button"
              onClick={confirm}
              disabled={selected.length !== 4}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-50"
            >
              Conferma gruppo
            </button>
          </div>
        </div>
      )}

      {message && (
        <p className="mt-3 text-center text-sm font-medium text-accent" role="alert">
          {message}
        </p>
      )}

      {finished && (
        <div className="mt-5 rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">
            {status === 'done' ? 'Quattro gruppi trovati!' : 'Errori finiti'}
          </p>
          <p className="mt-1 text-sm text-ink-2">
            Hai trovato <span className="tnum font-medium text-ink">{found.length} gruppi di 4</span>
            {status === 'closed' ? '. Ecco i gruppi che mancavano:' : '.'}
          </p>
          {status === 'closed' && (
            <div className="mt-3 space-y-2">
              {set.groups
                .filter((_, i) => !found.includes(i))
                .map((group) => {
                  const color = GROUP_COLORS[group.difficulty];
                  return (
                    <div
                      key={group.name}
                      className="rounded-xl px-4 py-3"
                      style={{ backgroundColor: color.bg, color: color.fg }}
                    >
                      <p className="font-display text-base font-semibold">
                        {group.name}{' '}
                        <span className="text-xs font-normal opacity-80">
                          ({DIFFICULTY_LABEL[group.difficulty]})
                        </span>
                      </p>
                      <p className="mt-0.5 text-sm font-medium">{group.words.join(' · ')}</p>
                    </div>
                  );
                })}
            </div>
          )}
          <p className="mt-3 text-sm text-ink-2">
            {rainbow
              ? `Bonus arcobaleno guadagnato: hai trovato i gruppi in ordine di difficoltà (1, 2, 3, 4): +${RAINBOW_BONUS} punti.`
              : 'Bonus arcobaleno non guadagnato: i gruppi non sono stati trovati in ordine di difficoltà (1, 2, 3, 4).'}
          </p>
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>
              {' '}({found.length * GROUP_POINTS} per i gruppi{rainbow ? `, ${RAINBOW_BONUS} di bonus arcobaleno` : ''}).
            </p>
          )}
          {isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">Punti già assegnati oggi per quattro gruppi.</p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="quattro-gruppi"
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
          <div className="mt-4 rounded-lg border border-ink/15 bg-raised p-3">
            <p className="text-sm font-medium text-ink">La trappola di oggi</p>
            <p className="mt-1 text-sm text-ink-2">
              Le parole {trapWords.join(', ')} sembrano il gruppo "{set.trapName}", ma ognuna
              appartiene a un gruppo diverso.
            </p>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            {isToday ? 'Domani sedici parole nuove.' : 'Prova un altro giorno dall\'archivio.'}
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-3">
        25 punti per ogni gruppo trovato, 100 punti di bonus arcobaleno solo se i gruppi si
        trovano in ordine di difficoltà. Attenzione alla trappola: 4 parole che sembrano un
        gruppo, ma non lo sono. Il colore di un gruppo appare solo dopo che lo trovi.
      </p>
    </div>
  );
};
