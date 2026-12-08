// Classifica pubblica: i punteggi si pubblicano con un soprannome, senza
// account. L'URL dell'API vive in un solo posto: LEADERBOARD_API_URL.
// Dopo la pubblicazione del Worker, mettere qui l'URL vero
// (quello *.workers.dev). Finché il Worker non è pubblicato, le chiamate
// falliscono e il sito mostra il messaggio di classifica non disponibile.
import { getPoints, type GameId } from './points';

export const LEADERBOARD_API_URL = 'https://cruciverba-leaderboard.muhammadammarjaved877.workers.dev';

export const GAME_NAMES: Record<GameId, string> = {
  cruciverba: 'Cruciverba',
  crucipuzzle: 'Crucipuzzle',
  impiccato: 'Impiccato',
  anagrammi: 'Anagrammi',
  quiz: 'Quiz di parole',
  'parola-del-giorno': 'Parola del giorno',
  'sette-lettere': 'Sette lettere',
  'cruciverba-crittografato': 'Cruciverba crittografato',
  'catena-di-parole': 'Catena di parole',
  'cinque-indizi': 'Cinque indizi',
  'quattro-gruppi': 'Quattro gruppi',
};

export const GAME_IDS: GameId[] = [
  'cruciverba',
  'crucipuzzle',
  'impiccato',
  'anagrammi',
  'quiz',
  'parola-del-giorno',
  'sette-lettere',
  'cruciverba-crittografato',
  'catena-di-parole',
  'cinque-indizi',
  'quattro-gruppi',
];

export interface LeaderboardEntry {
  nickname: string;
  points: number;
  games: Partial<Record<GameId, number>>;
}

export interface LeaderboardResponse {
  scope: 'today' | 'all';
  date: string;
  entries: LeaderboardEntry[];
}

const NICKNAME_KEY = 'cg-nickname';

export function getNickname(): string {
  try {
    return localStorage.getItem(NICKNAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveNickname(nickname: string): void {
  try {
    localStorage.setItem(NICKNAME_KEY, nickname);
  } catch {
    // storage unavailable; il soprannome resta solo per questa partita
  }
}

export async function submitScore(
  nickname: string,
  gameId: GameId,
  points: number,
  date: string,
): Promise<{ ok: boolean; kept?: number; error?: string }> {
  // Un invio è idempotente (il Worker tiene solo il miglior punteggio), così
  // un errore di rete può essere ritentato una volta senza rischi.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${LEADERBOARD_API_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname, gameId, points, date }),
        signal: AbortSignal.timeout(8000),
      });
      let data: { ok?: boolean; kept?: number; error?: string } = {};
      try {
        data = (await res.json()) as typeof data;
      } catch {
        data = {};
      }
      if (!res.ok || !data.ok) {
        return {
          ok: false,
          error:
            typeof data.error === 'string'
              ? data.error
              : 'Non si riesce a pubblicare il punteggio. Riprova.',
        };
      }
      return { ok: true, kept: data.kept };
    } catch {
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
  }
  return { ok: false, error: 'Non si riesce a pubblicare il punteggio. Riprova.' };
}

// Una lettura con timeout e ripetizioni: prima una richiesta lenta o fallita
// lasciava la pagina bloccata su "Caricamento..." senza rimedio. Ora un
// errore transitorio diventa una ripetizione invisibile.
async function fetchWithRetry(url: string, attempts = 3): Promise<Response> {
  let lastError: unknown = new Error('leaderboard unavailable');
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error('leaderboard unavailable');
      return res;
    } catch (err) {
      lastError = err;
      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

export async function fetchLeaderboard(
  scope: 'today' | 'all',
  game?: GameId,
  // Data locale del sito (YYYY-MM-DD) per la classifica di oggi: senza
  // di essa il Worker usa la data UTC, che tra la mezzanotte locale e la
  // mezzanotte UTC è ancora il giorno prima, e i punteggi del giorno nuovo
  // non comparirebbero. Per 'all' la data non serve.
  date?: string,
): Promise<LeaderboardResponse> {
  const params = new URLSearchParams({ scope });
  if (game) params.set('game', game);
  if (scope === 'today' && date) params.set('date', date);
  const res = await fetchWithRetry(`${LEADERBOARD_API_URL}/leaderboard?${params.toString()}`);
  return (await res.json()) as LeaderboardResponse;
}

// Sincronizza TUTTI i migliori punteggi locali con la classifica
// pubblica, per chi ha già scelto un soprannome. Serve a pubblicare
// anche i punteggi passati quando il giocatore sceglie il soprannome per
// la prima volta: non solo i giochi futuri, ma anche quelli già vinti.
// Il Worker accetta le date dal lancio del sito (5 dicembre 2026), e la
// classifica di sempre somma il miglior punteggio per gioco, quindi un
// punteggio vecchio non gonfia il totale. Gira al massimo una volta per
// caricamento della pagina.
let localBestsSynced = false;

export async function syncLocalBests(): Promise<void> {
  if (localBestsSynced) return;
  const nickname = getNickname().trim();
  if (!nickname) return;
  localBestsSynced = true;
  const store = getPoints();
  const jobs: Promise<unknown>[] = [];
  for (const [gameId, gp] of Object.entries(store.byGame) as [
    GameId,
    { total: number; best: number },
  ][]) {
    const best = gp?.best ?? 0;
    if (best <= 0) continue;
    const awardedDate = store.awarded[gameId];
    if (!awardedDate) continue;
    jobs.push(submitScore(nickname, gameId, best, awardedDate));
  }
  await Promise.allSettled(jobs);
}
