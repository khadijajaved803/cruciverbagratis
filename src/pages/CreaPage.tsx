import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordCreator } from '../components/CrosswordCreator';
import { CREA_ARTICLE_HTML } from '../data/creaArticle';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const CreaPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Crea cruciverba online: generatore di cruciverba da stampare"
        description="Crea cruciverba online: scrivi parole e definizioni, la griglia si crea da sola, da giocare e da stampare gratis."
        canonicalPath="/crea-cruciverba-online/"
      />
      <div className="mx-auto max-w-[720px]">
        <p className="leading-relaxed text-ink-2">
          Scrivi le tue parole e le definizioni, una per riga, e il generatore crea la griglia da
          solo. Giocalo nel browser, condividilo con un link o stampalo: è gratis e non serve
          registrarsi.
        </p>
        <div className="mt-6">
          <CrosswordCreator />
        </div>
      </div>
      <div
        className="article-content mx-auto mt-12 max-w-[720px]"
        dangerouslySetInnerHTML={{ __html: CREA_ARTICLE_HTML }}
      />
      <p className="mx-auto mt-10 max-w-[720px] text-sm leading-relaxed text-ink-3">
        Non hai ancora giocato? Torna al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
