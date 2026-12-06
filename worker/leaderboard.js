// Classifica pubblica di Cruciverba Gratis, Cloudflare Worker.
// Salva solo soprannome + gioco + punti + data. Nessun dato personale,
// nessun account, nessuna email, nessuna password.
// KV binding: LEADERBOARD. Nessun build: si pubblica con wrangler o dal
// pannello Cloudflare (vedi README.md in questa cartella).

const GAME_IDS = new Set([
  'cruciverba',
  'crucipuzzle',
  'impiccato',
  'anagrammi',
  'quiz',
  'parola-del-giorno',
  'sette-lettere',
  'cruciverba-crittografato',
]);

const ALLOWED_ORIGINS = new Set([
  'https://cruciverbagratis.pages.dev',
  'https://cruciverbagratis.online',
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
  const date = body.date;
  if (typeof date !== 'string' || !isValidDate(date)) {
    return errorResponse('Data non valida.', 400, origin);
  }
  // Si accettano solo oggi e ieri. C'è un giorno di tolleranza in più
  // (domani UTC) per il fuso orario: il sito è in Italia, UTC+1/+2, e la
  // sua "oggi" può essere il "domani" UTC del Worker per la prima ora del
  // giorno. I giorni più vecchi sono rifiutati per non far coltivare
  // punti vecchi.
  const today = todayUtc();
  if (date < addDays(today, -1) || date > addDays(today, 1)) {
    return errorResponse('Data non valida: si accettano solo oggi e ieri.', 400, origin);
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
  const today = todayUtc();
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
  return jsonResponse(
    { scope, date: today, entries },
    200,
    origin,
    { 'Cache-Control': 'public, max-age=60' },
  );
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
    if (url.pathname === '/submit' || url.pathname === '/leaderboard') {
      return errorResponse('Metodo non consentito.', 405, origin);
    }
    return errorResponse('Pagina non trovata.', 404, origin);
  },
};
