// Condivisione di un cruciverba creato dall'utente.
// Due modi, entrambi senza account:
//  1. Link completo: il cruciverba è dentro il link stesso (nella parte
//     dopo #, che il browser non manda mai al server). Niente server,
//     niente limiti, non scade mai.
//  2. Link corto: il cruciverba si salva nel Worker (KV) e il link ha solo
//     un codice corto. Serve il Worker; se il Worker non risponde, il link
//     completo funziona comunque.
// Il formato del cruciverba condiviso è compatto:
//   { t: titolo, s: dimensione, w: [[risposta, definizione], ...],
//     h: parola nascosta, p: "posizioni" }
// Le posizioni (p) sono 2 caratteri per parola, nello stesso ordine di w:
// primo carattere = riga × 2 + (verticale ? 1 : 0), secondo = colonna, in
// base62. Sono quelle della griglia vista da chi ha creato il cruciverba:
// chi apre il link vede esattamente lo stesso schema, non uno ricostruito.
// Le posizioni in chiaro ([risposta, definizione, riga, colonna, direzione])
// sono state scartate: misurate, un link di 30 parole arrivava a 1.980
// caratteri, a 20 dal limite di 2.000; con la stringa compatta sono 1.887.
// I link vecchi, senza p, funzionano ancora: la griglia si ricostruisce
// dalle parole come prima.
import { deflateSync, inflateSync } from 'fflate';
import { SITE_URL } from '../components/SEOHead';
import { LEADERBOARD_API_URL } from './leaderboard';

/** Una parola del cruciverba condiviso: [risposta, definizione]. */
export type SharedWordEntry = [answer: string, clue: string];

export interface SharedPuzzleData {
  /** Titolo del cruciverba. */
  t: string;
  /** Dimensione della griglia: 11, 15 o 21. */
  s: number;
  /** [risposta, definizione] per ogni parola. */
  w: SharedWordEntry[];
  /** Parola nascosta (può essere vuota). */
  h: string;
  /** Posizioni delle parole, 2 caratteri per parola, nello stesso ordine
   *  di w. Assente nei link vecchi (solo parole e definizioni). */
  p?: string;
}

/** La forma minima che serve per leggere le posizioni. */
export interface PositionedPuzzle {
  w: readonly SharedWordEntry[];
  s: number;
  p?: string;
}

const POSITION_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/** Codifica le posizioni in una stringa corta: 2 caratteri per parola.
 *  Riga e colonna vanno da 0 a 20, quindi ogni valore sta in un carattere
 *  base62. Primo carattere: riga × 2 + (verticale ? 1 : 0); secondo: colonna. */
export function encodePositions(
  words: readonly { row: number; col: number; direction: 'across' | 'down' }[],
): string {
  let out = '';
  for (const w of words) {
    out += POSITION_ALPHABET[w.row * 2 + (w.direction === 'down' ? 1 : 0)];
    out += POSITION_ALPHABET[w.col];
  }
  return out;
}

/** Decodifica le posizioni di un cruciverba condiviso. Null se il link è
 *  vecchio (senza posizioni) o se le posizioni sono rotte: lunghezza
 *  sbagliata, caratteri fuori alfabeto, riga o colonna fuori griglia,
 *  parola che non entra nella griglia. */
export function decodePositions(
  data: PositionedPuzzle,
): { row: number; col: number; direction: 'across' | 'down' }[] | null {
  if (typeof data.p !== 'string') return null;
  if (data.p.length !== 2 * data.w.length) return null;
  const out: { row: number; col: number; direction: 'across' | 'down' }[] = [];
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

/** Vero se il cruciverba ha le posizioni: chi apre il link vede la stessa
 *  griglia del creatore. Falso per i link vecchi (solo parole e definizioni). */
export function hasPositions(data: SharedPuzzleData): boolean {
  return decodePositions(data) !== null;
}

const MAX_WORDS = 30;
const MAX_TITLE = 100;
const MAX_CLUE = 200;
const MAX_HIDDEN = 20;
const SIZES = new Set([11, 15, 21]);

function hasBadChars(s: string): boolean {
  return /[<>\u0000-\u001F\u007F]/.test(s);
}

/**
 * Controlla che un oggetto abbia la forma di un cruciverba condiviso.
 * Le stesse regole valgono nel Worker: un link non può mai iniettare HTML
 * o parole fuori formato.
 */
export function validateSharedPuzzle(data: unknown): data is SharedPuzzleData {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  const d = data as Record<string, unknown>;
  if (typeof d.t !== 'string' || d.t.trim().length < 1 || d.t.length > MAX_TITLE) return false;
  if (hasBadChars(d.t)) return false;
  if (typeof d.s !== 'number' || !SIZES.has(d.s)) return false;
  if (!Array.isArray(d.w) || d.w.length < 2 || d.w.length > MAX_WORDS) return false;
  const seen = new Set<string>();
  for (const entry of d.w) {
    if (!Array.isArray(entry) || entry.length !== 2) return false;
    const [answer, clue] = entry as unknown[];
    if (typeof answer !== 'string' || !/^[A-Z]{2,21}$/.test(answer)) return false;
    if (seen.has(answer)) return false;
    seen.add(answer);
    if (typeof clue !== 'string' || clue.length > MAX_CLUE) return false;
    if (hasBadChars(clue)) return false;
  }
  // Le posizioni, se ci sono, devono valere per tutte le parole: stessa
  // lunghezza, caratteri validi, riga e colonna dentro la griglia, parola
  // che entra. Un link vecchio non ha p ed è valido così.
  if (d.p !== undefined) {
    const ok = decodePositions({
      w: d.w as SharedWordEntry[],
      s: d.s as number,
      p: d.p as string | undefined,
    });
    if (ok === null) return false;
  }
  if (typeof d.h !== 'string' || d.h.length > MAX_HIDDEN) return false;
  if (d.h !== '' && !/^[A-Z]+$/.test(d.h)) return false;
  return true;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  const CHUNK = 8192;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    const chunk = bytes.subarray(i, i + CHUNK);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(text: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null;
  let b64 = text.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  try {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

/** Comprime il cruciverba in una stringa corta, da mettere nel link. */
export function encodeSharedPuzzle(data: SharedPuzzleData): string {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(deflateSync(bytes, { level: 9 }));
}

/** Legge un cruciverba da una stringa codificata. Null se il link è rotto. */
export function decodeSharedPuzzle(payload: string): SharedPuzzleData | null {
  if (!payload || payload.length > 10000) return null;
  const bytes = base64UrlToBytes(payload);
  if (!bytes) return null;
  try {
    const json = new TextDecoder().decode(inflateSync(bytes));
    const data: unknown = JSON.parse(json);
    return validateSharedPuzzle(data) ? data : null;
  } catch {
    return null;
  }
}

/** Il link completo, con il cruciverba dentro (dopo #). */
export function buildShareUrl(payload: string): string {
  return `${SITE_URL}/condividi/#p=${payload}`;
}

/** Il link corto, con solo il codice (dopo ?id=). */
export function buildShortPuzzleUrl(id: string): string {
  return `${SITE_URL}/condividi/?id=${id}`;
}

export interface ShortLinkResult {
  ok: boolean;
  id?: string;
  error?: string;
}

/** Salva il cruciverba nel Worker e restituisce il codice corto. */
export async function createShortPuzzleLink(data: SharedPuzzleData): Promise<ShortLinkResult> {
  try {
    const res = await fetch(`${LEADERBOARD_API_URL}/puzzle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ puzzle: data }),
    });
    let parsed: { id?: string; error?: string } = {};
    try {
      parsed = (await res.json()) as typeof parsed;
    } catch {
      parsed = {};
    }
    if (!res.ok || !parsed.id) {
      return {
        ok: false,
        error:
          typeof parsed.error === 'string'
            ? parsed.error
            : 'Non si riesce a creare il link corto. Usa il link completo.',
      };
    }
    return { ok: true, id: parsed.id };
  } catch {
    return { ok: false, error: 'Non si riesce a creare il link corto. Usa il link completo.' };
  }
}

/** Copia un testo negli appunti. Funziona anche nei browser vecchi. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const done = document.execCommand('copy');
      document.body.removeChild(area);
      return done;
    } catch {
      return false;
    }
  }
}

// "Copia e modifica": il cruciverba aperto da un link si rimanda al
// creatore, già compilato, così chiunque lo può copiare e cambiare.
const EDIT_SHARED_KEY = 'cg-edit-shared';

export interface EditSharedData {
  title: string;
  text: string;
  hidden: string;
  size: number;
}

export function saveEditShared(data: EditSharedData): void {
  try {
    sessionStorage.setItem(EDIT_SHARED_KEY, JSON.stringify(data));
  } catch {
    // storage non disponibile; il pulsante non fa nulla di utile
  }
}

export function readEditShared(): EditSharedData | null {
  try {
    const raw = sessionStorage.getItem(EDIT_SHARED_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(EDIT_SHARED_KEY);
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    const d = data as Record<string, unknown>;
    if (typeof d.title !== 'string' || typeof d.text !== 'string') return null;
    if (typeof d.hidden !== 'string' || typeof d.size !== 'number') return null;
    if (!SIZES.has(d.size)) return null;
    return { title: d.title, text: d.text, hidden: d.hidden, size: d.size };
  } catch {
    return null;
  }
}
