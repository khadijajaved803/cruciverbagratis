import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { TERMINI_ARTICLE_HTML } from '../data/terminiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: TERMINI_H1, rest: TERMINI_REST } = splitArticleH1(TERMINI_ARTICLE_HTML);
const { items: TERMINI_FAQ, rest: TERMINI_BODY, sectionId: TERMINI_FAQ_ID } = splitArticleFaq(TERMINI_REST);

export const TerminiPage: React.FC<PageProps> = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Termini di utilizzo: condizioni d'uso del sito - Cruciverba Gratis"
        description="Termini di utilizzo: uso del sito gratuito, contenuti generati dagli utenti e limitazione di responsabilità del sito."
        canonicalPath="/termini/"
        type="article"
        schemaJson={faqSchema(TERMINI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: TERMINI_H1 }} />
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: TERMINI_BODY }}
      />
      <FaqAccordion items={TERMINI_FAQ} sectionId={TERMINI_FAQ_ID} />
    </div>
  );
};
