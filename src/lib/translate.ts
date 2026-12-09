// Google Translate (la barra di Chrome) riscrive il DOM e serve la pagina
// tramite il suo proxy: la navigazione client-side (pushState) non viene
// intercettata e tradotta, e le mutazioni del DOM rompono React (schermo
// bianco / "this site can't be reached"). Quando la traduzione è attiva,
// la navigazione deve essere un caricamento completo della pagina, così
// Google Translate intercetta il cambio di pagina e traduce anche quella
// nuova.
export function isGoogleTranslateActive(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  // Cookie impostato da Google Translate quando l'utente traduce, es. "googtrans=/it/en".
  if (/(^|;)\s*googtrans=/.test(document.cookie)) return true;
  // Elementi del DOM di Google Translate (banner / frame).
  if (document.querySelector('.goog-te-banner-frame, .goog-te-menu-frame, #google_translate_element')) return true;
  // Pagina servita tramite il proxy di traduzione.
  if (/translate\.google/.test(window.location.hostname)) return true;
  return false;
}
