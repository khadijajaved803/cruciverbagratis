import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { AnagramGame } from '../components/AnagramGame';
import { AnagramSolver } from '../components/AnagramSolver';
import { ANAGRAMMI_ARTICLE_HTML } from '../data/anagrammiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: ANAGRAMMI_H1, rest: ANAGRAMMI_REST } = splitArticleH1(ANAGRAMMI_ARTICLE_HTML);
const { items: ANAGRAMMI_FAQ, rest: ANAGRAMMI_BODY, sectionId: ANAGRAMMI_FAQ_ID } =
  splitArticleFaq(ANAGRAMMI_REST);

export const AnagrammiPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Anagrammi online gratis: gioca con gli anagrammi in italiano"
        description="Anagrammi online gratis: gioca con gli anagrammi in italiano e trova parole con lettere, senza registrazione."
        canonicalPath="/anagrammi/"
        schemaJson={faqSchema(ANAGRAMMI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: ANAGRAMMI_H1 }} />
      <p className="leading-relaxed text-ink-2">
        Risolvi l'anagramma del giorno con l'indizio, oppure usa il risolutore con le tue lettere.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <AnagramGame />
      </div>

      <div className="mx-auto mt-10 max-w-[720px]">
        <AnagramSolver />
      </div>

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: ANAGRAMMI_BODY }}
      />

      <FaqAccordion items={ANAGRAMMI_FAQ} sectionId={ANAGRAMMI_FAQ_ID} />

      <p className="mt-12 leading-relaxed text-ink-2">
        Preferisci le definizioni? Gioca al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
