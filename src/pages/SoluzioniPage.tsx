import React from 'react';
import { SEOHead } from '../components/SEOHead';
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
        Il risolutore di schemi arriva presto. Intanto la guida qui sotto spiega come trovare
        ogni soluzione, e puoi giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
      <div
        className="article-content mt-8"
        dangerouslySetInnerHTML={{ __html: SOLUZIONI_ARTICLE_HTML }}
      />
    </div>
  );
};
