import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { PRIVACY_ARTICLE_HTML } from '../data/privacyArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: PRIVACY_H1, rest: PRIVACY_REST } = splitArticleH1(PRIVACY_ARTICLE_HTML);
const { items: PRIVACY_FAQ, rest: PRIVACY_BODY, sectionId: PRIVACY_FAQ_ID } = splitArticleFaq(PRIVACY_REST);

export const PrivacyPage: React.FC<PageProps> = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Informativa privacy: trattamento dati personali - Cruciverba Gratis"
        description="Informativa privacy di Cruciverba Gratis: nessun dato personale, punti nel browser e classifica pubblica."
        canonicalPath="/privacy/"
        type="article"
        schemaJson={faqSchema(PRIVACY_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: PRIVACY_H1 }} />
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: PRIVACY_BODY }}
      />
      <FaqAccordion items={PRIVACY_FAQ} sectionId={PRIVACY_FAQ_ID} />
    </div>
  );
};
