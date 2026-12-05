import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { PatternSolver } from '../components/PatternSolver';
import { SOLUZIONI_ARTICLE_HTML } from '../data/soluzioniArticle';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const SoluzioniPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Soluzioni cruciverba: parole crociate online gratis con soluzioni"
        description="Soluzioni cruciverba: cerca la risposta per definizione o per lettere, con esempi veri e il risolutore gratis."
        canonicalPath="/soluzioni-cruciverba/"
      />
      <p className="leading-relaxed text-ink-2">
        Hai una parola a metà? Il risolutore qui sotto trova tutte le parole che entrano nello
        schema. La guida più giù spiega anche come cercare per definizione, e puoi giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
      <div className="mt-6">
        <PatternSolver />
      </div>
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: SOLUZIONI_ARTICLE_HTML }}
      />
    </div>
  );
};
