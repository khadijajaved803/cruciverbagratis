// Punti: locali, senza account. Salvati in localStorage sotto 'cg-points'.
// Un gioco assegna punti solo la prima volta che il suo puzzle del giorno
// viene completato; le ripetizioni e la pratica danno 0 punti. Il badge
// nell'header e la sezione "I tuoi punti" in home si aggiornano con
// l'evento 'cg-points' (ogni assegnazione lo emette).

export type GameId =
  | 'cruciverba'
  | 'crucipuzzle'
  | 'impiccato'
  | 'anagrammi'
  | 'quiz'
  | 'parola-del-giorno'
  | 'sette-lettere'
  | 'cruciverba-crittografato'
  | 'catena-di-parole'
  | 'cinque-indizi'
  | 'quattro-gruppi';

export interface GamePoints {
  /** Punti totali guadagnati in questo gioco. */
  total: number;
  /** Miglior punteggio di una singola partita. */
  best: number;
}

export interface PointsStore {
  total: number;
  /** Punti del giorno corrente (data locale YYYY-MM-DD). */
  today: { date: string; points: number };
  byGame: Partial<Record<GameId, GamePoints>>;
  /** Ultima data in cui ogni gioco ha assegnato punti. */
  awarded: Partial<Record<GameId, string>>;
}

const KEY = 'cg-points';

export const POINTS_EVENT = 'cg-points';

function zeroStore(): PointsStore {
  return { total: 0, today: { date: '', points: 0 }, byGame: {}, awarded: {} };
}

function loadPoints(): PointsStore {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return zeroStore();
    const parsed = JSON.parse(raw) as Partial<PointsStore>;
    return {
      total: typeof parsed.total === 'number' ? parsed.total : 0,
      today:
        parsed.today && typeof parsed.today.points === 'number'
          ? { date: parsed.today.date ?? '', points: parsed.today.points }
          : { date: '', points: 0 },
      byGame: parsed.byGame ?? {},
      awarded: parsed.awarded ?? {},
    };
  } catch {
    return zeroStore();
  }
}

function savePoints(store: PointsStore): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // storage unavailable; the game still works for the session
  }
}

export function getPoints(): PointsStore {
  return loadPoints();
}

export function getTodayPoints(dateStr: string): number {
  const store = loadPoints();
  return store.today.date === dateStr ? store.today.points : 0;
}

export function getGameBest(gameId: GameId): number {
  return loadPoints().byGame[gameId]?.best ?? 0;
}

/**
 * Assegna punti per un gioco, ma solo se quel gioco non ha già assegnato
 * punti in questa data (dateStr è la data del puzzle, YYYY-MM-DD).
 * Restituisce i punti assegnati (0 se già assegnati oggi).
 */
export function addPoints(gameId: GameId, points: number, dateStr: string): number {
  const store = loadPoints();
  if (store.awarded[gameId] === dateStr) return 0;
  store.awarded[gameId] = dateStr;
  store.total += points;
  const game = store.byGame[gameId] ?? { total: 0, best: 0 };
  game.total += points;
  game.best = Math.max(game.best, points);
  store.byGame[gameId] = game;
  // Il secchiello "oggi" segue il giorno corrente, non la data del puzzle
  // (un puzzle di archivio non deve spostare i punti di oggi).
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`;
  if (store.today.date === today) {
    store.today.points += points;
  } else {
    store.today = { date: today, points };
  }
  savePoints(store);
  try {
    window.dispatchEvent(new Event(POINTS_EVENT));
  } catch {
    // ignore
  }
  return points;
}
