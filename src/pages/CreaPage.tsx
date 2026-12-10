import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordCreator } from '../components/CrosswordCreator';
import { CREA_ARTICLE_HTML } from '../data/creaArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CREA_H1, rest: CREA_REST } = splitArticleH1(CREA_ARTICLE_HTML);
const { items: CREA_FAQ, rest: CREA_BODY, sectionId: CREA_FAQ_ID } = splitArticleFaq(CREA_REST);

export const CreaPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Crea cruciverba online gratis: generatore con parola nascosta"
        description="Crea cruciverba online: scrivi parole e definizioni, la griglia si crea da sola, da giocare e da stampare gratis."
        canonicalPath="/crea-cruciverba-online/"
        type="article"
      schemaJson={faqSchema(CREA_FAQ)}
      />
      <div className="article-content no-print" dangerouslySetInnerHTML={{ __html: CREA_H1 }} />
      <div>
        <p className="no-print leading-relaxed text-ink-2">
          Scrivi le tue parole e le definizioni, una per riga, e il generatore crea la griglia da
          solo. Giocalo nel browser, condividilo con un link o stampalo: è gratis e non serve
          registrarsi.
        </p>
        <div className="mt-6">
          <CrosswordCreator />
        </div>
      </div>
      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: CREA_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={CREA_FAQ} sectionId={CREA_FAQ_ID} />
      </div>
      <p className="no-print mt-10 text-sm leading-relaxed text-ink-3">
        Non hai ancora giocato? Torna al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
