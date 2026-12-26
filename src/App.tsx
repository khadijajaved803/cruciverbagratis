import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BambiniPage } from './pages/BambiniPage';
import { AnzianiPage } from './pages/AnzianiPage';
import { StamparePage } from './pages/StamparePage';
import { SoluzioniPage } from './pages/SoluzioniPage';
import { CluePage } from './pages/CluePage';
import { DefinizioniPage } from './pages/DefinizioniPage';
import { cluePageBySlug } from './data/cluePages';
import { CreaPage } from './pages/CreaPage';
import { CrucipuzzlePage } from './pages/CrucipuzzlePage';
import { FormatiPage } from './pages/FormatiPage';
import { InglesePage } from './pages/InglesePage';
import { ImpiccatoPage } from './pages/ImpiccatoPage';
import { AnagrammiPage } from './pages/AnagrammiPage';
import { QuizPage } from './pages/QuizPage';
import { ParolaDelGiornoPage } from './pages/ParolaDelGiornoPage';
import { SetteLetterePage } from './pages/SetteLetterePage';
import { CrittografatoPage } from './pages/CrittografatoPage';
import { CatenaDiParolePage } from './pages/CatenaDiParolePage';
import { CinqueIndiziPage } from './pages/CinqueIndiziPage';
import { QuattroGruppiPage } from './pages/QuattroGruppiPage';
import { ClassificaPage } from './pages/ClassificaPage';
import { CondividiPage } from './pages/CondividiPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TerminiPage } from './pages/TerminiPage';
import { ChiSiamoPage } from './pages/ChiSiamoPage';
import { ContattiPage } from './pages/ContattiPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { playClick } from './lib/sound';
import { isGoogleTranslateActive } from './lib/translate';
import { cleanPreviewLeakSaves } from './lib/dailyPuzzle';

// Small site, twenty-six pages: pages are imported directly, one bundle, no
// lazy loading and no loading flash. The prerender step writes static HTML
// per route, so the first paint is real content.
function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  let clean = path.trim();
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (!clean.endsWith('/')) clean = `${clean}/`;
  return clean;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      // Con Google Translate attivo, il ritorno (pulsante Indietro del
      // browser o pulsante "Indietro" del sito, che chiama history.back())
      // non può essere un re-render client-side: Google Translate ha
      // mutato il DOM della pagina precedente e React, ricreando la
      // pagina, tenta insertBefore su nodi che non sono più figli del
      // loro genitore (NotFoundError) e la pagina crolla. Un caricamento
      // completo ricarica la pagina pulita e Google Translate la
      // ritraduce.
      if (isGoogleTranslateActive()) {
        window.location.reload();
        return;
      }
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Arrivo diretto con ancora (es. /#gioco): scorri alla sezione.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
    return () => window.clearTimeout(t);
    // Solo al primo caricamento.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pulizia una tantum dei salvataggi lasciati dalla vecchia anteprima
  // "Gioca domani" (schemi di domani salvati sotto la chiave del giorno
  // vero): agisce solo la prima volta per caricamento di pagina.
  useEffect(() => {
    cleanPreviewLeakSaves();
  }, []);

  // A soft click sound on every button and link, everywhere on the site.
  // Typing and the completion chime are played by the games themselves.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest('button, a, [role="button"], input, select, textarea')) playClick();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const handleNavigate = (path: string) => {
    const [pathPart, hashPart] = path.split('#');
    const normalized = normalizePath(pathPart || '/');
    const hash = hashPart ? `#${hashPart}` : '';
    const scrollToHash = () => {
      if (!hashPart) return false;
      const el = document.getElementById(hashPart);
      if (!el) return false;
      el.scrollIntoView({ behavior: 'smooth' });
      return true;
    };
    if (normalized === currentPath) {
      if (hash) {
        window.history.replaceState({}, '', `${normalized}${hash}`);
        scrollToHash();
      }
      return;
    }
    // Con Google Translate attivo, la navigazione client-side (pushState)
    // non viene intercettata e tradotta, e le mutazioni del DOM di Google
    // Translate rompono React (schermo bianco / "this site can't be
    // reached"): si fa un caricamento completo della pagina, che Google
    // Translate intercetta e traduce.
    if (isGoogleTranslateActive()) {
      window.location.href = `${normalized}${hash}`;
      return;
    }
    window.history.pushState({}, '', `${normalized}${hash}`);
    setCurrentPath(normalized);
    if (hash) {
      // La sezione esiste solo dopo il render della nuova pagina.
      requestAnimationFrame(() => {
        if (!scrollToHash()) window.setTimeout(scrollToHash, 50);
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  const renderPage = () => {
    // Indice alfabetico di tutte le definizioni risolte.
    if (currentPath === '/soluzioni-cruciverba/definizioni/') {
      return <DefinizioniPage onNavigate={handleNavigate} />;
    }
    // Pagine soluzione per singola definizione: /soluzioni-cruciverba/<slug>/
    // (la pagina hub esatta resta nel case qui sotto).
    if (
      currentPath.startsWith('/soluzioni-cruciverba/') &&
      currentPath !== '/soluzioni-cruciverba/'
    ) {
      const slug = currentPath
        .replace('/soluzioni-cruciverba/', '')
        .replace(/\/$/, '');
      const cluePage = cluePageBySlug(slug);
      if (cluePage) {
        return <CluePage page={cluePage} onNavigate={handleNavigate} />;
      }
    }
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/cruciverba-per-bambini/':
        return <BambiniPage onNavigate={handleNavigate} />;
      case '/cruciverba-per-anziani/':
        return <AnzianiPage onNavigate={handleNavigate} />;
      case '/cruciverba-da-stampare/':
        return <StamparePage onNavigate={handleNavigate} />;
      case '/soluzioni-cruciverba/':
        return <SoluzioniPage onNavigate={handleNavigate} />;
      case '/crea-cruciverba-online/':
        return <CreaPage onNavigate={handleNavigate} />;
      case '/crucipuzzle/':
        return <CrucipuzzlePage onNavigate={handleNavigate} />;
      case '/cruciverba-schema-libero/':
        return <FormatiPage onNavigate={handleNavigate} />;
      case '/cruciverba-in-inglese/':
        return <InglesePage onNavigate={handleNavigate} />;
      case '/impiccato/':
        return <ImpiccatoPage onNavigate={handleNavigate} />;
      case '/anagrammi/':
        return <AnagrammiPage onNavigate={handleNavigate} />;
      case '/quiz-di-parole/':
        return <QuizPage onNavigate={handleNavigate} />;
      case '/parola-del-giorno/':
        return <ParolaDelGiornoPage onNavigate={handleNavigate} />;
      case '/sette-lettere/':
        return <SetteLetterePage onNavigate={handleNavigate} />;
      case '/cruciverba-crittografato/':
        return <CrittografatoPage onNavigate={handleNavigate} />;
      case '/catena-di-parole/':
        return <CatenaDiParolePage onNavigate={handleNavigate} />;
      case '/cinque-indizi/':
        return <CinqueIndiziPage onNavigate={handleNavigate} />;
      case '/quattro-gruppi/':
        return <QuattroGruppiPage onNavigate={handleNavigate} />;
      case '/classifica/':
        return <ClassificaPage onNavigate={handleNavigate} />;
      case '/condividi/':
        return <CondividiPage onNavigate={handleNavigate} />;
      case '/privacy/':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case '/termini/':
        return <TerminiPage onNavigate={handleNavigate} />;
      case '/chi-siamo/':
        return <ChiSiamoPage onNavigate={handleNavigate} />;
      case '/contatti/':
        return <ContattiPage onNavigate={handleNavigate} />;
      case '/disclaimer/':
        return <DisclaimerPage onNavigate={handleNavigate} />;
      default:
        return (
          <div className="mx-auto max-w-md px-4 py-24 text-center">
            <h1 className="mb-3 font-display text-3xl font-semibold text-ink">
              Pagina non trovata
            </h1>
            <p className="mb-6 text-sm leading-relaxed text-ink-2">
              Non abbiamo trovato la pagina a questo indirizzo.
            </p>
            <button
              type="button"
              onClick={() => handleNavigate('/')}
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-dark"
            >
              Torna alla home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main className="flex-1">
        {currentPath !== '/' && (
          <div className="mx-auto max-w-[1200px] px-6 pt-4 lg:px-8">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-1.5 text-sm text-ink hover:bg-raised"
              aria-label="Torna alla pagina precedente"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Indietro
            </button>
          </div>
        )}
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
