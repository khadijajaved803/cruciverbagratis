import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { CHI_SIAMO_ARTICLE_HTML } from '../data/chiSiamoArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CHI_SIAMO_H1, rest: CHI_SIAMO_REST } = splitArticleH1(CHI_SIAMO_ARTICLE_HTML);
const { items: CHI_SIAMO_FAQ, rest: CHI_SIAMO_BODY, sectionId: CHI_SIAMO_FAQ_ID } = splitArticleFaq(CHI_SIAMO_REST);

export const ChiSiamoPage: React.FC<PageProps> = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Chi siamo: cruciverba gratis e giochi di parole online gratis"
        description="Chi siamo: cruciverba gratis e giochi di parole online in italiano, nuovi ogni giorno, gratis e senza account."
        canonicalPath="/chi-siamo/"
        type="article"
        schemaJson={faqSchema(CHI_SIAMO_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: CHI_SIAMO_H1 }} />
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: CHI_SIAMO_BODY }}
      />
      <FaqAccordion items={CHI_SIAMO_FAQ} sectionId={CHI_SIAMO_FAQ_ID} />
    </div>
  );
};
