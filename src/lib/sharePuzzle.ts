// Condivisione di un cruciverba creato dall'utente.
// Due modi, entrambi senza account:
//  1. Link completo: il cruciverba è dentro il link stesso (nella parte
//     dopo #, che il browser non manda mai al server). Niente server,
//     niente limiti, non scade mai.
//  2. Link corto: il cruciverba si salva nel Worker (KV) e il link ha solo
//     un codice corto. Serve il Worker; se il Worker non risponde, il link
//     completo funziona comunque.
// Il formato del cruciverba condiviso è compatto:
//   { t: titolo, s: dimensione, w: [[risposta, definizione], ...], h: parola nascosta }
// La griglia si ricostruisce da queste parole quando si apre il link.
import { deflateSync, inflateSync } from 'fflate';
import { SITE_URL } from '../components/SEOHead';
import { LEADERBOARD_API_URL } from './leaderboard';

export interface SharedPuzzleData {
  /** Titolo del cruciverba. */
  t: string;
  /** Dimensione della griglia: 11, 15 o 21. */
  s: number;
  /** [risposta, definizione] per ogni parola. */
  w: [string, string][];
  /** Parola nascosta (può essere vuota). */
  h: string;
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
