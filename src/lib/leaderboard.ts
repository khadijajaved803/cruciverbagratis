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
  try {
    const res = await fetch(`${LEADERBOARD_API_URL}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname, gameId, points, date }),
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
    return { ok: false, error: 'Non si riesce a pubblicare il punteggio. Riprova.' };
  }
}

export async function fetchLeaderboard(
  scope: 'today' | 'all',
  game?: GameId,
): Promise<LeaderboardResponse> {
  const params = new URLSearchParams({ scope });
  if (game) params.set('game', game);
  const res = await fetch(`${LEADERBOARD_API_URL}/leaderboard?${params.toString()}`);
  if (!res.ok) throw new Error('leaderboard unavailable');
  return (await res.json()) as LeaderboardResponse;
}

// Sincronizza i migliori punteggi locali di oggi e ieri con la classifica
// pubblica, per chi ha già scelto un soprannome. Serve a recuperare i
// giochi vinti quando la pubblicazione era ancora manuale (e quindi un
// gioco non pubblicato non arrivava mai in classifica): senza questo
// passaggio quei punti resterebbero solo sul dispositivo. Gira al massimo
// una volta per caricamento della pagina; i giochi più vecchi di ieri non
// si possono inviare, perché il Worker accetta solo oggi e ieri.
let localBestsSynced = false;

function localDayStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`;
}

export async function syncLocalBests(): Promise<void> {
  if (localBestsSynced) return;
  const nickname = getNickname().trim();
  if (!nickname) return;
  localBestsSynced = true;
  const store = getPoints();
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const allowed = new Set([localDayStr(now), localDayStr(yesterday)]);
  const jobs: Promise<unknown>[] = [];
  for (const [gameId, gp] of Object.entries(store.byGame) as [
    GameId,
    { total: number; best: number },
  ][]) {
    const best = gp?.best ?? 0;
    if (best <= 0) continue;
    const awardedDate = store.awarded[gameId];
    if (!awardedDate || !allowed.has(awardedDate)) continue;
    jobs.push(submitScore(nickname, gameId, best, awardedDate));
  }
  await Promise.allSettled(jobs);
}
