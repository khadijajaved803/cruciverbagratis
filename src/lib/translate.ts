// Google Translate (la barra di Chrome) riscrive il DOM e serve la pagina
// tramite il suo proxy: la navigazione client-side (pushState) non viene
// intercettata e tradotta, e le mutazioni del DOM rompono React (schermo
// bianco / "this site can't be reached"). Quando la traduzione è attiva,
// la navigazione deve essere un caricamento completo della pagina, così
// Google Translate intercetta il cambio di pagina e traduce anche quella
// nuova.
//
// PERCHÉ IL RILEVAMENTO PRECEDENTE FALLIVA (corretto qui): i tre vecchi
// controlli erano solo per il widget di Google Translate (element.js),
// che questo sito non carica mai. La traduzione integrata di Chrome
// (dalla barra degli indirizzi) non imposta cookie, non inietta banner
// frame e non cambia hostname: traduce sul posto. Quindi
// isGoogleTranslateActive() restituiva sempre false e ogni guardia che
// dipendeva da essa era codice morto. I marcatori verificati per la
// traduzione integrata di Chrome sono invece: elementi <font> (Translate
// avvolge ogni nodo di testo tradotto in <font style="vertical-align:
// inherit;"> annidati), la classe translated-ltr/translated-rtl su <html>,
// e lang di <html> cambiato da 'it' alla lingua di destinazione.

let translateDetected = false;

/** Segna la traduzione come rilevata. Una volta impostato, non viene mai
 *  azzerato durante questo caricamento della pagina: Translate non si
 *  "disattiva" da solo, e un flag che si azzera rischierebbe di far
 *  ripartire i timer nel DOM mutato. */
function markDetected(): void {
  translateDetected = true;
}

export function isGoogleTranslateActive(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  // (1) Flag impostato una volta per tutte dall'osservatore.
  if (translateDetected) return true;
  // (2) PRIMARIO: un elemento <font> nel DOM. Il sito non ne usa mai
  // (verificato con grep: zero <font> in src/, index.html, CSS e dati
  // degli articoli), quindi un <font> può venire solo da Translate.
  if (document.querySelector('font')) {
    markDetected();
    return true;
  }
  // (3) ALTO: classe translated-ltr / translated-rtl su <html>.
  const htmlEl = document.documentElement;
  if (
    htmlEl.classList.contains('translated-ltr') ||
    htmlEl.classList.contains('translated-rtl')
  ) {
    markDetected();
    return true;
  }
  // (4) CORROBORANTE (mai da solo come unico segnale, ma qui è già
  // preceduto dai controlli sopra): lang di <html> cambiato da 'it'.
  if (htmlEl.lang && htmlEl.lang !== 'it') {
    markDetected();
    return true;
  }
  // (5) CORROBORANTE: il tooltip di Translate nel body.
  if (document.getElementById('goog-gt-tt')) {
    markDetected();
    return true;
  }
  // (6) CORROBORANTE: l'API di Translate esposta sulla pagina.
  const w = window as unknown as { google?: { translate?: unknown } };
  if (w.google && w.google.translate) {
    markDetected();
    return true;
  }
  // (7) FALLBACK LEGACY (widget element.js / proxy): innocui, tenuti per
  // compatibilità. Il regex dell'hostname ora copre anche il proxy
  // moderno *.translate.goog e translate.googleusercontent.com.
  if (/(^|;)\s*googtrans=/.test(document.cookie)) {
    markDetected();
    return true;
  }
  if (document.querySelector('.goog-te-banner-frame, .goog-te-menu-frame, #google_translate_element')) {
    markDetected();
    return true;
  }
  if (
    /(^|\.)translate\.google\./.test(window.location.hostname) ||
    /(^|\.)translate\.goog$/.test(window.location.hostname) ||
    /(^|\.)translate\.googleusercontent\.com$/.test(window.location.hostname)
  ) {
    markDetected();
    return true;
  }
  return false;
}

/** Osserva il DOM e imposta il flag di traduzione nel momento in cui
 *  Google Translate tocca la pagina. Non fa setState e non scrive nel
 *  DOM: imposta solo il flag e si disconnette, così il costo finisce al
 *  rilevamento. Il flag viene letto al prossimo tick dei timer (microtask,
 *  prima del prossimo macrotask/timer), quindi il controllo sincrono
 *  dentro i setTimeout lo vede in tempo. Restituisce una cleanup che
 *  disconnette l'osservatore. */
export function watchForGoogleTranslate(): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
    return () => {};
  }
  const observer = new MutationObserver((mutations) => {
    // Controlli O(1) per primi: classe / lang di <html>. (Niente
    // querySelector('font') sull'intero albero a ogni batch: quello è
    // costoso e qui non serve, perché i nodi aggiunti vengono scansionati
    // sotto.)
    const htmlEl = document.documentElement;
    if (
      translateDetected ||
      htmlEl.classList.contains('translated-ltr') ||
      htmlEl.classList.contains('translated-rtl') ||
      (htmlEl.lang && htmlEl.lang !== 'it')
    ) {
      markDetected();
      observer.disconnect();
      return;
    }
    // Altrimenti scansiona solo i nodi aggiunti in questo batch (mai un
    // querySelector('font') sull'intero albero a ogni batch).
    for (const mutation of mutations) {
      for (const node of Array.from(mutation.addedNodes)) {
        if (node.nodeType !== 1) continue;
        const el = node as Element;
        if (
          el.tagName === 'FONT' ||
          el.id === 'goog-gt-tt' ||
          el.querySelector('font, #goog-gt-tt')
        ) {
          markDetected();
          observer.disconnect();
          return;
        }
      }
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['lang', 'class'],
  });
  return () => observer.disconnect();
}
