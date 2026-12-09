// Classifica pubblica di Cruciverba Gratis, Cloudflare Worker.
// Salva solo soprannome + gioco + punti + data. Nessun dato personale,
// nessun account, nessuna email, nessuna password.
// KV binding: LEADERBOARD. Nessun build: si pubblica con wrangler o dal
// pannello Cloudflare (vedi README.md in questa cartella).
//
// Salva anche i cruciverba condivisi: POST /puzzle crea un link corto
// (codice di 6 caratteri), GET /puzzle?id=... lo rilegge. I cruciverba
// condivisi non hanno account e non scadono.

const GAME_IDS = new Set([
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
]);

// Punteggio massimo possibile per gioco, dalla logica dei giochi sul
// sito: oltre questo valore il punteggio non può essere reale, quindi
// viene rifiutato. Catena: 6 parole nascoste × 100 + 50 di bonus tempo;
// cruciverba e anagrammi e crittografato: 100 + 50 di bonus tempo;
// parola del giorno: 100 + 20 per tentativo rimasto (6 tentativi).
// Il massimo per il cruciverba è quello di Difficile (250): il Worker
// conosce solo il gioco, non il livello, quindi il tetto deve essere il
// massimo più alto (Facile 150, Medio 200, Difficile 250).
const GAME_MAX_POINTS = {
  cruciverba: 250,
  crucipuzzle: 100,
  impiccato: 160,
  anagrammi: 150,
  quiz: 120,
  'parola-del-giorno': 200,
  'sette-lettere': 150,
  'cruciverba-crittografato': 150,
  'catena-di-parole': 650,
  'cinque-indizi': 200,
  'quattro-gruppi': 200,
};

const ALLOWED_ORIGINS = new Set([
  'https://cruciverbagratis.pages.dev',
  'https://cruciverbaonlinegratis.com',
]);

const RATE_LIMIT_MAX = 20; // invii all'ora per IP
const RATE_LIMIT_TTL = 3600; // secondi
const MAX_KEYS = 5000; // massimo di chiavi lette per una classifica
const READ_CHUNK = 50; // letture KV in parallelo per blocco

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(data, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin),
      ...extraHeaders,
    },
  });
}

function errorResponse(message, status, origin) {
  return jsonResponse({ error: message }, status, origin);
}

function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function isValidDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const d = new Date(`${str}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === str;
}

function cleanNickname(raw) {
  if (typeof raw !== 'string') return null;
  const name = raw.trim();
  if (name.length < 1 || name.length > 20) return null;
  // Niente tag HTML e niente caratteri di controllo.
  if (/[<>\u0000-\u001F\u007F]/.test(name)) return null;
  return name;
}

function clientIp(request) {
  const cf = request.headers.get('cf-connecting-ip');
  if (cf) return cf.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

async function handleSubmit(request, env, origin) {
  let body;
  try {
    body = await request.json();
  } catch {
    return errorResponse('Dati non validi.', 400, origin);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse('Dati non validi.', 400, origin);
  }
  const nickname = cleanNickname(body.nickname);
  if (nickname === null) {
    return errorResponse('Soprannome non valido: da 1 a 20 caratteri, senza tag.', 400, origin);
  }
  const gameId = body.gameId;
  if (typeof gameId !== 'string' || !GAME_IDS.has(gameId)) {
    return errorResponse('Gioco non valido.', 400, origin);
  }
  const points = body.points;
  if (typeof points !== 'number' || !Number.isInteger(points) || points < 0 || points > 1000) {
    return errorResponse('Punti non validi: un numero intero da 0 a 1000.', 400, origin);
  }
  // Oltre il massimo possibile per quel gioco il punteggio non può essere
  // reale (per esempio 200 a quiz, che ne vale al massimo 120): viene
  // rifiutato, così nessuno può gonfiare la classifica a mano.
  const maxPoints = GAME_MAX_POINTS[gameId];
  if (maxPoints !== undefined && points > maxPoints) {
    return errorResponse('Punti non validi: troppi per questo gioco.', 400, origin);
  }
  const date = body.date;
  if (typeof date !== 'string' || !isValidDate(date)) {
    return errorResponse('Data non valida.', 400, origin);
  }
  // Si accetta qualsiasi data dal lancio del sito (5 dicembre 2026) fino
  // a oggi, con un giorno di tolleranza in più (domani UTC) per il fuso
  // orario: il sito è in Italia, UTC+1/+2, e la sua "oggi" può essere il
  // "domani" UTC del Worker per la prima ora del giorno. Le date vecchie
  // servono per pubblicare anche i punteggi passati quando un giocatore
  // sceglie il soprannome per la prima volta: la classifica di sempre
  // somma il miglior punteggio per gioco, quindi una data vecchia non
  // gonfia il totale, conta solo quel miglior punteggio.
  const today = todayUtc();
  if (date < '2026-12-05' || date > addDays(today, 1)) {
    return errorResponse('Data non valida.', 400, origin);
  }

  // Limite: al massimo 20 invii all'ora per IP.
  const ip = clientIp(request);
  const rlKey = `rl:${ip}`;
  const rlRaw = await env.LEADERBOARD.get(rlKey);
  const rlCount = rlRaw ? parseInt(rlRaw, 10) || 0 : 0;
  if (rlCount >= RATE_LIMIT_MAX) {
    return errorResponse("Troppi invii. Riprova tra un'ora.", 429, origin);
  }
  await env.LEADERBOARD.put(rlKey, String(rlCount + 1), { expirationTtl: RATE_LIMIT_TTL });

  // Conta solo il miglior punteggio per soprannome, gioco e data.
  const key = `s:${gameId}:${date}:${encodeURIComponent(nickname)}`;
  const existingRaw = await env.LEADERBOARD.get(key);
  const existing = existingRaw === null ? null : parseInt(existingRaw, 10);
  if (existing !== null && !Number.isNaN(existing) && existing >= points) {
    return jsonResponse({ ok: true, kept: existing }, 200, origin);
  }
  await env.LEADERBOARD.put(key, String(points));
  return jsonResponse({ ok: true, kept: points }, 200, origin);
}

async function listAllScoreKeys(env) {
  const names = [];
  let cursor;
  do {
    const page = await env.LEADERBOARD.list({ prefix: 's:', limit: 1000, cursor });
    for (const k of page.keys) names.push(k.name);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && names.length < MAX_KEYS);
  return names;
}

function parseScoreKey(name) {
  // s:<gameId>:<date>:<nickname codificato>
  const parts = name.split(':');
  if (parts.length !== 4 || parts[0] !== 's') return null;
  const gameId = parts[1];
  const date = parts[2];
  if (!GAME_IDS.has(gameId) || !isValidDate(date)) return null;
  let nickname;
  try {
    nickname = decodeURIComponent(parts[3]);
  } catch {
    return null;
  }
  return { gameId, date, nickname };
}

async function handleLeaderboard(request, env, origin) {
  const url = new URL(request.url);
  const scope = url.searchParams.get('scope') || 'today';
  if (scope !== 'today' && scope !== 'all') {
    return errorResponse('Ambito non valido: today o all.', 400, origin);
  }
  const game = url.searchParams.get('game');
  if (game !== null && !GAME_IDS.has(game)) {
    return errorResponse('Gioco non valido.', 400, origin);
  }
  // La data "oggi" può arrivare dal sito (la sua data locale): tra la
  // mezzanotte locale e la mezzanotte UTC il sito è già nel giorno nuovo
  // mentre l'UTC è ancora nel giorno vecchio, e senza questo parametro i
  // punteggi del giorno nuovo non comparirebbero nella classifica di oggi
  // (l'utente pensa che i punti del giorno dopo non funzionino). Se il
  // parametro manca o non è una data valida, si usa la data UTC. La
  // classifica di oggi così si azzera quando finisce il giorno del sito,
  // non ore dopo; quella di sempre non si azzera mai.
  const dateParam = url.searchParams.get('date');
  const today =
    scope === 'today' && dateParam !== null && isValidDate(dateParam)
      ? dateParam
      : todayUtc();
  const names = await listAllScoreKeys(env);
  // Le letture dei valori avvengono in parallelo, a blocchi, per non
  // superare i limiti del Worker con tante chiavi.
  const values = new Map();
  for (let i = 0; i < names.length; i += READ_CHUNK) {
    const chunk = names.slice(i, i + READ_CHUNK);
    const results = await Promise.all(chunk.map((n) => env.LEADERBOARD.get(n)));
    chunk.forEach((n, j) => values.set(n, results[j]));
  }
  // soprannome -> { games: { gameId: miglior punteggio } }
  const byNickname = new Map();
  for (const name of names) {
    const parsed = parseScoreKey(name);
    if (!parsed) continue;
    if (scope === 'today' && parsed.date !== today) continue;
    if (game !== null && parsed.gameId !== game) continue;
    const valueRaw = values.get(name);
    const value = valueRaw === null || valueRaw === undefined ? NaN : parseInt(valueRaw, 10);
    if (Number.isNaN(value)) continue;
    let entry = byNickname.get(parsed.nickname);
    if (!entry) {
      entry = { nickname: parsed.nickname, games: {} };
      byNickname.set(parsed.nickname, entry);
    }
    const current = entry.games[parsed.gameId];
    if (current === undefined || value > current) entry.games[parsed.gameId] = value;
  }
  const entries = [...byNickname.values()]
    .map((e) => ({
      nickname: e.nickname,
      points: Object.values(e.games).reduce((a, b) => a + b, 0),
      games: e.games,
    }))
    .sort((a, b) => b.points - a.points || a.nickname.localeCompare(b.nickname, 'it'))
    .slice(0, 20);
  // La classifica di oggi cambia spesso (nuovi punteggi): 5 secondi di
  // cache la tengono fresca e assorbono comunque una raffica di ricariche
  // (una sola scansione KV ogni 5 secondi per URL). Quella di sempre
  // cambia di rado (solo quando qualcuno batte un record): 60 secondi.
  return jsonResponse(
    { scope, date: today, entries },
    200,
    origin,
    { 'Cache-Control': scope === 'today' ? 'public, max-age=5' : 'public, max-age=60' },
  );
}

// --- Cruciverba condivisi (link corto) ---

const PUZZLE_MAX_BYTES = 10240; // 10 KB per cruciverba
const PUZZLE_RATE_LIMIT_MAX = 20; // creazioni all'ora per IP
const PUZZLE_ID_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const PUZZLE_ID_LENGTH = 6;

function hasBadCharsPuzzle(s) {
  return /[<>\u0000-\u001F\u007F]/.test(s);
}

// Le stesse regole del sito (src/lib/sharePuzzle.ts): un link non può mai
// iniettare HTML o parole fuori formato. Ogni parola è [risposta, definizione];
// le posizioni, se ci sono, sono una stringa p di 2 caratteri base62 per
// parola, nello stesso ordine di w: primo carattere = riga × 2 + (verticale
// ? 1 : 0), secondo = colonna. I link vecchi non hanno p.
const POSITION_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function decodePositionsPuzzle(data) {
  if (typeof data.p !== 'string') return null;
  if (data.p.length !== 2 * data.w.length) return null;
  const out = [];
  for (let i = 0; i < data.w.length; i++) {
    const v = POSITION_ALPHABET.indexOf(data.p[2 * i]);
    const col = POSITION_ALPHABET.indexOf(data.p[2 * i + 1]);
    if (v < 0 || col < 0) return null;
    const row = Math.floor(v / 2);
    const direction = v % 2 === 1 ? 'down' : 'across';
    const answer = data.w[i][0];
    if (row < 0 || row >= data.s || col < 0 || col >= data.s) return null;
    if (direction === 'across' && col + answer.length > data.s) return null;
    if (direction === 'down' && row + answer.length > data.s) return null;
    out.push({ row, col, direction });
  }
  return out;
}

function validatePuzzle(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (typeof data.t !== 'string' || data.t.trim().length < 1 || data.t.length > 100) return false;
  if (hasBadCharsPuzzle(data.t)) return false;
  if (typeof data.s !== 'number' || (data.s !== 11 && data.s !== 15 && data.s !== 21)) return false;
  if (!Array.isArray(data.w) || data.w.length < 2 || data.w.length > 30) return false;
  const seen = new Set();
  for (const entry of data.w) {
    if (!Array.isArray(entry) || entry.length !== 2) return false;
    const [answer, clue] = entry;
    if (typeof answer !== 'string' || !/^[A-Z]{2,21}$/.test(answer)) return false;
    if (seen.has(answer)) return false;
    seen.add(answer);
    if (typeof clue !== 'string' || clue.length > 200) return false;
    if (hasBadCharsPuzzle(clue)) return false;
  }
  if (data.p !== undefined && decodePositionsPuzzle(data) === null) return false;
  if (typeof data.h !== 'string' || data.h.length > 20) return false;
  if (data.h !== '' && !/^[A-Z]+$/.test(data.h)) return false;
  return true;
}

function randomPuzzleId() {
  const bytes = new Uint8Array(PUZZLE_ID_LENGTH);
  crypto.getRandomValues(bytes);
  let id = '';
  for (const b of bytes) id += PUZZLE_ID_CHARS[b % PUZZLE_ID_CHARS.length];
  return id;
}

async function handleCreatePuzzle(request, env, origin) {
  let body;
  try {
    body = await request.json();
  } catch {
    return errorResponse('Dati non validi.', 400, origin);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse('Dati non validi.', 400, origin);
  }
  if (JSON.stringify(body).length > PUZZLE_MAX_BYTES) {
    return errorResponse('Cruciverba troppo grande.', 400, origin);
  }
  if (!validatePuzzle(body.puzzle)) {
    return errorResponse('Cruciverba non valido.', 400, origin);
  }

  // Limite: al massimo 20 creazioni all'ora per IP (chiave separata da
  // quella dei punteggi, così un limite non blocca l'altro).
  const ip = clientIp(request);
  const rlKey = `rlp:${ip}`;
  const rlRaw = await env.LEADERBOARD.get(rlKey);
  const rlCount = rlRaw ? parseInt(rlRaw, 10) || 0 : 0;
  if (rlCount >= PUZZLE_RATE_LIMIT_MAX) {
    return errorResponse("Troppi cruciverba creati. Riprova tra un'ora.", 429, origin);
  }
  await env.LEADERBOARD.put(rlKey, String(rlCount + 1), { expirationTtl: RATE_LIMIT_TTL });

  // Codice corto unico: se esiste già, si riprova con un altro.
  let id = '';
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = randomPuzzleId();
    const existing = await env.LEADERBOARD.get(`x:${candidate}`);
    if (existing === null) {
      id = candidate;
      break;
    }
  }
  if (!id) return errorResponse('Riprova tra un momento.', 500, origin);
  await env.LEADERBOARD.put(`x:${id}`, JSON.stringify(body.puzzle));
  return jsonResponse({ id }, 200, origin);
}

async function handleGetPuzzle(request, env, origin) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id') || '';
  if (!/^[A-Za-z0-9]{6}$/.test(id)) {
    return errorResponse('Codice non valido.', 400, origin);
  }
  const raw = await env.LEADERBOARD.get(`x:${id}`);
  if (raw === null) {
    return errorResponse('Cruciverba non trovato.', 404, origin);
  }
  let puzzle;
  try {
    puzzle = JSON.parse(raw);
  } catch {
    return errorResponse('Cruciverba non trovato.', 404, origin);
  }
  if (!validatePuzzle(puzzle)) {
    return errorResponse('Cruciverba non trovato.', 404, origin);
  }
  // I cruciverba condivisi non cambiano mai: si possono tenere in cache.
  return jsonResponse(puzzle, 200, origin, { 'Cache-Control': 'public, max-age=3600' });
}

export default {
  async fetch(request, env, _ctx) {
    const origin = request.headers.get('Origin');
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    const url = new URL(request.url);
    if (url.pathname === '/submit' && request.method === 'POST') {
      return handleSubmit(request, env, origin);
    }
    if (url.pathname === '/leaderboard' && request.method === 'GET') {
      return handleLeaderboard(request, env, origin);
    }
    if (url.pathname === '/puzzle' && request.method === 'POST') {
      return handleCreatePuzzle(request, env, origin);
    }
    if (url.pathname === '/puzzle' && request.method === 'GET') {
      return handleGetPuzzle(request, env, origin);
    }
    if (url.pathname === '/submit' || url.pathname === '/leaderboard' || url.pathname === '/puzzle') {
      return errorResponse('Metodo non consentito.', 405, origin);
    }
    return errorResponse('Pagina non trovata.', 404, origin);
  },
};
