import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { DISCLAIMER_ARTICLE_HTML } from '../data/disclaimerArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: DISCLAIMER_H1, rest: DISCLAIMER_REST } = splitArticleH1(DISCLAIMER_ARTICLE_HTML);
const { items: DISCLAIMER_FAQ, rest: DISCLAIMER_BODY, sectionId: DISCLAIMER_FAQ_ID } = splitArticleFaq(DISCLAIMER_REST);

export const DisclaimerPage: React.FC<PageProps> = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Disclaimer: contenuti, errori e responsabilità | Cruciverba Gratis"
        description="Disclaimer di Cruciverba Gratis: contenuti di intrattenimento, possibili errori, nessuna affiliazione e link esterni"
        canonicalPath="/disclaimer/"
        type="article"
        schemaJson={faqSchema(DISCLAIMER_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: DISCLAIMER_H1 }} />
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: DISCLAIMER_BODY }}
      />
      <FaqAccordion items={DISCLAIMER_FAQ} sectionId={DISCLAIMER_FAQ_ID} />
    </div>
  );
};
