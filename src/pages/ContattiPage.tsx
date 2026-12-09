import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { CONTATTI_ARTICLE_HTML } from '../data/contattiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CONTATTI_H1, rest: CONTATTI_REST } = splitArticleH1(CONTATTI_ARTICLE_HTML);
const { items: CONTATTI_FAQ, rest: CONTATTI_BODY, sectionId: CONTATTI_FAQ_ID } = splitArticleFaq(CONTATTI_REST);

export const ContattiPage: React.FC<PageProps> = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Contatti: feedback, suggerimenti e aiuto | Cruciverba Gratis"
        description="Contatti Cruciverba Gratis: invia feedback, segnala un errore o proponi un nuovo gioco gratuito online."
        canonicalPath="/contatti/"
        type="article"
        schemaJson={faqSchema(CONTATTI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: CONTATTI_H1 }} />
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: CONTATTI_BODY }}
      />
      <FaqAccordion items={CONTATTI_FAQ} sectionId={CONTATTI_FAQ_ID} />
    </div>
  );
};
