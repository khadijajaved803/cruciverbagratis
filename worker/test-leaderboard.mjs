// Test del Worker della classifica (KV finto in memoria).
// Uso: node worker/test-leaderboard.mjs
import worker from './leaderboard.js';

class MockKV {
  constructor() {
    this.store = new Map();
  }
  async get(key) {
    return this.store.has(key) ? this.store.get(key) : null;
  }
  async put(key, value, _opts) {
    this.store.set(key, value);
  }
  async list({ prefix = '', limit = 1000, cursor } = {}) {
    const names = [...this.store.keys()].filter((k) => k.startsWith(prefix)).sort();
    const start = cursor ? parseInt(cursor, 10) : 0;
    const page = names.slice(start, start + limit);
    const next = start + limit;
    return {
      keys: page.map((name) => ({ name })),
      list_complete: next >= names.length,
      cursor: next >= names.length ? undefined : String(next),
    };
  }
}

const env = { LEADERBOARD: new MockKV() };
let passed = 0;
let failed = 0;

function check(name, condition, extra = '') {
  if (condition) {
    passed++;
    console.log(`  OK ${name}`);
  } else {
    failed++;
    console.log(`  NO ${name} ${extra}`);
  }
}

function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}
function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

async function call(method, path, body, ip = '1.2.3.4', origin = 'https://cruciverbaonlinegratis.com') {
  const init = { method, headers: { 'cf-connecting-ip': ip } };
  if (origin) init.headers.Origin = origin;
  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  const res = await worker.fetch(new Request(`https://worker.example${path}`, init), env, {});
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { status: res.status, data, headers: res.headers };
}

const today = todayUtc();
const yesterday = addDays(today, -1);
const beforeLaunch = '2026-12-04';
// Una data dopo il lancio ma più vecchia di ieri: deve essere accettata.
const oldValid = '2026-12-06';

console.log('Invio valido e miglior punteggio');
let r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'impiccato', points: 100, date: today });
check('invio valido -> 200 ok kept 100', r.status === 200 && r.data.ok === true && r.data.kept === 100, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'impiccato', points: 80, date: today });
check('punteggio più basso non sovrascrive (kept 100)', r.status === 200 && r.data.kept === 100, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'impiccato', points: 150, date: today });
check('punteggio più alto sovrascrive (kept 150)', r.status === 200 && r.data.kept === 150, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'quiz', points: 80, date: today });
check('altro gioco, stesso soprannome -> 200', r.status === 200 && r.data.kept === 80, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Anna', gameId: 'impiccato', points: 160, date: today });
check('altro soprannome -> 200 (160 è il massimo per impiccato)', r.status === 200 && r.data.kept === 160, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'impiccato', points: 155, date: yesterday });
check('ieri accettato -> 200', r.status === 200 && r.data.kept === 155, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Lucia', gameId: 'anagrammi', points: 120, date: oldValid });
check('data vecchia dopo il lancio accettata -> 200', r.status === 200 && r.data.kept === 120, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Mario', gameId: 'anagrammi', points: 10, date: beforeLaunch });
check('data prima del lancio rifiutata -> 400', r.status === 400, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Luigi', gameId: 'catena-di-parole', points: 10, date: today });
check('nuovo gioco catena-di-parole -> 200', r.status === 200 && r.data.kept === 10, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Luigi', gameId: 'cinque-indizi', points: 20, date: today });
check('nuovo gioco cinque-indizi -> 200', r.status === 200 && r.data.kept === 20, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Luigi', gameId: 'quattro-gruppi', points: 30, date: today });
check('nuovo gioco quattro-gruppi -> 200', r.status === 200 && r.data.kept === 30, JSON.stringify(r.data));

console.log('Invii non validi rifiutati');
const bad = [
  ['soprannome vuoto', { nickname: '   ', gameId: 'impiccato', points: 10, date: today }],
  ['soprannome troppo lungo', { nickname: 'A'.repeat(21), gameId: 'impiccato', points: 10, date: today }],
  ['soprannome con tag', { nickname: 'Mario<script>', gameId: 'impiccato', points: 10, date: today }],
  ['gioco non valido', { nickname: 'Mario', gameId: 'sudoku', points: 10, date: today }],
  ['punti negativi', { nickname: 'Mario', gameId: 'impiccato', points: -1, date: today }],
  ['punti oltre 1000', { nickname: 'Mario', gameId: 'impiccato', points: 1001, date: today }],
  ['punti oltre il massimo per impiccato (160)', { nickname: 'Mario', gameId: 'impiccato', points: 161, date: today }],
  ['punti oltre il massimo per quiz (120)', { nickname: 'Mario', gameId: 'quiz', points: 121, date: today }],
  ['punti oltre il massimo per cruciverba (250)', { nickname: 'Mario', gameId: 'cruciverba', points: 251, date: today }],
  ['punti oltre il massimo per catena (650)', { nickname: 'Mario', gameId: 'catena-di-parole', points: 651, date: today }],
  ['punti oltre il massimo per parola del giorno (200)', { nickname: 'Mario', gameId: 'parola-del-giorno', points: 201, date: today }],
  ['punti non interi', { nickname: 'Mario', gameId: 'impiccato', points: 10.5, date: today }],
  ['punti come stringa', { nickname: 'Mario', gameId: 'impiccato', points: '10', date: today }],
  ['data prima del lancio', { nickname: 'Mario', gameId: 'impiccato', points: 10, date: beforeLaunch }],
  ['data non valida', { nickname: 'Mario', gameId: 'impiccato', points: 10, date: '2026-13-40' }],
];
for (const [name, body] of bad) {
  const res = await call('POST', '/submit', body, '2.2.2.2');
  check(`${name} -> 400`, res.status === 400 && typeof res.data.error === 'string', JSON.stringify(res.data));
}
r = await call('POST', '/submit', undefined, '2.2.2.2');
check('corpo assente -> 400', r.status === 400, JSON.stringify(r.data));

console.log('Limite di invii');
for (let i = 0; i < 20; i++) {
  await call('POST', '/submit', { nickname: `Giocatore${i}`, gameId: 'quiz', points: 10, date: today }, '9.9.9.9');
}
r = await call('POST', '/submit', { nickname: 'Giocatore20', gameId: 'quiz', points: 10, date: today }, '9.9.9.9');
check('21esimo invio dallo stesso IP -> 429', r.status === 429, JSON.stringify(r.data));

console.log('Classifica');
r = await call('GET', '/leaderboard?scope=today', undefined, '1.1.1.1');
check('oggi -> 200 con entries', r.status === 200 && Array.isArray(r.data.entries), JSON.stringify(r.data));
const anna = r.data.entries.find((e) => e.nickname === 'Anna');
check('Anna oggi: 160 punti, solo impiccato', anna && anna.points === 160 && anna.games.impiccato === 160 && !anna.games.quiz, JSON.stringify(anna));
const mario = r.data.entries.find((e) => e.nickname === 'Mario');
check('Mario oggi: 150 + 80 = 230, con dettaglio per gioco', mario && mario.points === 230 && mario.games.impiccato === 150 && mario.games.quiz === 80, JSON.stringify(mario));
check('Mario 230 primo, Anna 160 seconda', r.data.entries[0].nickname === 'Mario' && r.data.entries[1].nickname === 'Anna', JSON.stringify(r.data.entries.map((e) => e.nickname)));
const luigi = r.data.entries.find((e) => e.nickname === 'Luigi');
check('Luigi oggi: 10 + 20 + 30 = 60, con i tre giochi nuovi', luigi && luigi.points === 60 && luigi.games['catena-di-parole'] === 10 && luigi.games['cinque-indizi'] === 20 && luigi.games['quattro-gruppi'] === 30, JSON.stringify(luigi));
check('cache di oggi: 5 secondi', (r.headers.get('Cache-Control') || '').includes('max-age=5'), r.headers.get('Cache-Control'));

r = await call('GET', '/leaderboard?scope=all', undefined, '1.1.1.1');
check('cache di sempre: 60 secondi', (r.headers.get('Cache-Control') || '').includes('max-age=60'), r.headers.get('Cache-Control'));
const marioAll = r.data.entries.find((e) => e.nickname === 'Mario');
check('sempre: Mario impiccato = miglior tra oggi e ieri (155)', marioAll && marioAll.games.impiccato === 155 && marioAll.points === 235, JSON.stringify(marioAll));

r = await call('GET', '/leaderboard?scope=all&game=impiccato', undefined, '1.1.1.1');
check('per gioco: solo impiccato, Anna prima (160)', r.status === 200 && r.data.entries[0].nickname === 'Anna' && r.data.entries[0].games.impiccato === 160 && Object.keys(r.data.entries[0].games).length === 1, JSON.stringify(r.data.entries.slice(0, 2)));

console.log('Parametro date per la classifica di oggi');
// Una data passata (mai uguale a oggi): il punteggio compare solo quando
// la si chiede con ?date=, così la classifica di oggi segue il giorno del
// sito e non la data UTC del Worker.
const pastDay = addDays(today, -2);
r = await call('POST', '/submit', { nickname: 'Sara', gameId: 'quiz', points: 40, date: pastDay }, '6.6.6.6');
check('invio con data passata -> 200', r.status === 200 && r.data.kept === 40, JSON.stringify(r.data));
r = await call('GET', `/leaderboard?scope=today&date=${pastDay}`, undefined, '1.1.1.1');
check('oggi con ?date=passata mostra Sara', r.status === 200 && r.data.date === pastDay && r.data.entries.some((e) => e.nickname === 'Sara' && e.points === 40), JSON.stringify(r.data));
r = await call('GET', '/leaderboard?scope=today', undefined, '1.1.1.1');
check('oggi senza ?date= non mostra Sara (giorno UTC)', r.status === 200 && !r.data.entries.some((e) => e.nickname === 'Sara'), JSON.stringify(r.data.entries.map((e) => e.nickname)));
r = await call('GET', '/leaderboard?scope=today&date=2026-13-40', undefined, '1.1.1.1');
check('oggi con ?date= non valida usa la data UTC', r.status === 200 && r.data.date === today && !r.data.entries.some((e) => e.nickname === 'Sara'), JSON.stringify(r.data));

console.log('Massimo per gioco (al limite accettato)');
r = await call('POST', '/submit', { nickname: 'Pino', gameId: 'cruciverba', points: 250, date: today }, '7.7.7.7');
check('cruciverba al massimo (250, Difficile) -> 200', r.status === 200 && r.data.kept === 250, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Pino', gameId: 'catena-di-parole', points: 650, date: today }, '7.7.7.7');
check('catena al massimo (650) -> 200', r.status === 200 && r.data.kept === 650, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Pino', gameId: 'parola-del-giorno', points: 200, date: today }, '7.7.7.7');
check('parola del giorno al massimo (200) -> 200', r.status === 200 && r.data.kept === 200, JSON.stringify(r.data));
r = await call('POST', '/submit', { nickname: 'Pino', gameId: 'impiccato', points: 160, date: today }, '7.7.7.7');
check('impiccato al massimo (160) -> 200', r.status === 200 && r.data.kept === 160, JSON.stringify(r.data));
r = await call('GET', '/leaderboard?scope=all&game=sudoku', undefined, '1.1.1.1');
check('gioco non valido in lettura -> 400', r.status === 400, JSON.stringify(r.data));

console.log('CORS e metodi');
r = await call('GET', '/leaderboard?scope=today', undefined, '1.1.1.1', 'https://cruciverbaonlinegratis.com');
check('origine consentita eco', r.headers.get('Access-Control-Allow-Origin') === 'https://cruciverbaonlinegratis.com', r.headers.get('Access-Control-Allow-Origin'));
r = await call('GET', '/leaderboard?scope=today', undefined, '1.1.1.1', 'https://cattivo.example');
check('origine non consentita: nessun eco', r.headers.get('Access-Control-Allow-Origin') === null, r.headers.get('Access-Control-Allow-Origin'));
const opt = await worker.fetch(new Request('https://worker.example/submit', { method: 'OPTIONS', headers: { Origin: 'https://cruciverbaonlinegratis.com' } }), env, {});
check('preflight OPTIONS -> 204', opt.status === 204, String(opt.status));
r = await call('GET', '/submit', undefined, '1.1.1.1');
check('GET /submit -> 405', r.status === 405, JSON.stringify(r.data));
r = await call('GET', '/sconosciuto', undefined, '1.1.1.1');
check('percorso sconosciuto -> 404', r.status === 404, JSON.stringify(r.data));

console.log('Cruciverba condivisi (link corto)');
const goodPuzzle = {
  t: 'Cruciverba di laurea',
  s: 15,
  w: [
    ['TESI', 'Il documento più salvato del computer'],
    ['PIZZA', 'Con pomodoro e mozzarella'],
    ['TRENO', 'Viaggia sui binari'],
  ],
  h: 'LAUREATO',
};
r = await call('POST', '/puzzle', { puzzle: goodPuzzle }, '3.3.3.3');
check('creazione valida -> 200 con id di 6 caratteri', r.status === 200 && typeof r.data.id === 'string' && /^[A-Za-z0-9]{6}$/.test(r.data.id), JSON.stringify(r.data));
const puzzleId = r.data.id;
r = await call('GET', `/puzzle?id=${puzzleId}`, undefined, '1.1.1.1');
check('lettura del codice -> 200 con lo stesso cruciverba', r.status === 200 && r.data.t === goodPuzzle.t && r.data.w.length === 3 && r.data.h === 'LAUREATO', JSON.stringify(r.data));
check('cache di 1 ora', (r.headers.get('Cache-Control') || '').includes('max-age=3600'), r.headers.get('Cache-Control'));
r = await call('GET', '/puzzle?id=Zz9z9z', undefined, '1.1.1.1');
check('codice inesistente -> 404', r.status === 404, JSON.stringify(r.data));
r = await call('GET', '/puzzle?id=troppo-lungo', undefined, '1.1.1.1');
check('codice non valido -> 400', r.status === 400, JSON.stringify(r.data));
r = await call('GET', '/puzzle', undefined, '1.1.1.1');
check('codice assente -> 400', r.status === 400, JSON.stringify(r.data));
console.log('Cruciverba condivisi con posizione (link nuovi)');
const B62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const posStr = (list) =>
  list.map(([r, c, d]) => B62[r * 2 + (d === 'down' ? 1 : 0)] + B62[c]).join('');
const goodPositionedPuzzle = {
  t: 'Cruciverba di laurea',
  s: 15,
  w: [
    ['TESI', 'Il documento più salvato del computer'],
    ['PIZZA', 'Con pomodoro e mozzarella'],
    ['TRENO', 'Viaggia sui binari'],
  ],
  h: 'LAUREATO',
  p: posStr([[7, 5, 'across'], [3, 9, 'down'], [10, 2, 'across']]),
};
r = await call('POST', '/puzzle', { puzzle: goodPositionedPuzzle }, '5.5.5.5');
check('creazione con posizioni -> 200 con id di 6 caratteri', r.status === 200 && typeof r.data.id === 'string' && /^[A-Za-z0-9]{6}$/.test(r.data.id), JSON.stringify(r.data));
const posId = r.data.id;
r = await call('GET', `/puzzle?id=${posId}`, undefined, '1.1.1.1');
check('lettura -> 200 con le posizioni intatte', r.status === 200 && r.data.p === goodPositionedPuzzle.p && r.data.w.length === 3, JSON.stringify(r.data));
const badPositioned = [
  ['stringa troppo corta', { t: 'X', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '', p: 'ab' }],
  ['stringa troppo lunga', { t: 'X', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '', p: 'abcdef' }],
  ['carattere fuori alfabeto', { t: 'X', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '', p: 'a!cd' }],
  ['riga fuori griglia', { t: 'X', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '', p: posStr([[15, 5, 'across'], [2, 3, 'down']]) }],
  ['parola che non entra', { t: 'X', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '', p: posStr([[7, 12, 'across'], [2, 3, 'down']]) }],
];
for (const [name, body] of badPositioned) {
  const res = await call('POST', '/puzzle', { puzzle: body }, '6.6.6.6');
  check(`${name} -> 400`, res.status === 400, JSON.stringify(res.data));
}
const badPuzzles = [
  ['parola con minuscole', { t: 'X', s: 15, w: [['Tesi', 'Clue'], ['PIZZA', 'Clue']], h: '' }],
  ['parola troppo corta', { t: 'X', s: 15, w: [['A', 'Clue'], ['PIZZA', 'Clue']], h: '' }],
  ['parola duplicata', { t: 'X', s: 15, w: [['PIZZA', 'Clue'], ['PIZZA', 'Clue']], h: '' }],
  ['definizione con tag', { t: 'X', s: 15, w: [['PIZZA', 'Clue<script>'], ['TRENO', 'Clue']], h: '' }],
  ['una sola parola', { t: 'X', s: 15, w: [['PIZZA', 'Clue']], h: '' }],
  ['dimensione non valida', { t: 'X', s: 13, w: [['PIZZA', 'Clue'], ['TRENO', 'Clue']], h: '' }],
  ['titolo vuoto', { t: '   ', s: 15, w: [['PIZZA', 'Clue'], ['TRENO', 'Clue']], h: '' }],
  ['parola nascosta con minuscole', { t: 'X', s: 15, w: [['PIZZA', 'Clue'], ['TRENO', 'Clue']], h: 'Laureato' }],
  ['cruciverba assente', {}],
];
for (const [name, body] of badPuzzles) {
  const res = await call('POST', '/puzzle', body, '4.4.4.4');
  check(`${name} -> 400`, res.status === 400, JSON.stringify(res.data));
}
r = await call('POST', '/puzzle', { puzzle: { ...goodPuzzle, w: Array.from({ length: 31 }, (_, i) => [`PAROLA${i}`, 'Clue']) } }, '4.4.4.4');
check('31 parole -> 400', r.status === 400, JSON.stringify(r.data));
console.log('Limite di creazioni');
for (let i = 0; i < 20; i++) {
  await call('POST', '/puzzle', { puzzle: { ...goodPuzzle, t: `Test ${i}` } }, '8.8.8.8');
}
r = await call('POST', '/puzzle', { puzzle: goodPuzzle }, '8.8.8.8');
check('21esima creazione dallo stesso IP -> 429', r.status === 429, JSON.stringify(r.data));
r = await call('GET', '/puzzle', undefined, '1.1.1.1', 'https://cattivo.example');
check('GET /puzzle senza id, origine non consentita: nessun eco', r.headers.get('Access-Control-Allow-Origin') === null, r.headers.get('Access-Control-Allow-Origin'));
r = await call('DELETE', '/puzzle', undefined, '1.1.1.1');
check('DELETE /puzzle -> 405', r.status === 405, JSON.stringify(r.data));

console.log(`\n${passed} superati, ${failed} falliti`);
process.exit(failed === 0 ? 0 : 1);
