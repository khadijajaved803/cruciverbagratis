import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { PatternSolver } from '../components/PatternSolver';
import { SOLUZIONI_ARTICLE_HTML } from '../data/soluzioniArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { CLUE_PAGES } from '../data/cluePages';
import { ArrowRight } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: SOLUZIONI_H1, rest: SOLUZIONI_REST } = splitArticleH1(SOLUZIONI_ARTICLE_HTML);
const { items: SOLUZIONI_FAQ, rest: SOLUZIONI_BODY, sectionId: SOLUZIONI_FAQ_ID } = splitArticleFaq(SOLUZIONI_REST);

export const SoluzioniPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Soluzioni cruciverba: parole crociate online gratis con soluzioni"
        description="Soluzioni cruciverba: cerca la risposta per definizione o per lettere, con esempi veri e il risolutore gratis."
        canonicalPath="/soluzioni-cruciverba/"
        type="article"
      schemaJson={faqSchema(SOLUZIONI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: SOLUZIONI_H1 }} />
      <p className="leading-relaxed text-ink-2">
        Hai una parola a metà? Il risolutore qui sotto trova tutte le parole che entrano nello
        schema. La guida più giù spiega anche come cercare per definizione, e puoi giocare al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
      <div className="mt-6">
        <PatternSolver />
      </div>
      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: SOLUZIONI_BODY }}
      />

      <FaqAccordion items={SOLUZIONI_FAQ} sectionId={SOLUZIONI_FAQ_ID} />

      {CLUE_PAGES.length > 0 && (
        <section aria-label="Definizioni risolte una a una" className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Definizioni risolte una a una
          </h2>
          <p className="mt-3 leading-relaxed text-ink-2">
            Le definizioni più cercate, risolte una al giorno con risposta,
            numero di lettere e schema.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[...CLUE_PAGES].slice(-12).reverse().map((p) => (
              <li key={p.slug}>
                <a
                  href={`/soluzioni-cruciverba/${p.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/soluzioni-cruciverba/${p.slug}/`);
                  }}
                  className="group block rounded-xl border border-ink/15 bg-surface px-5 py-4 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-[17px] font-semibold leading-snug text-ink underline decoration-accent/40 decoration-2 underline-offset-4 group-hover:decoration-accent">
                      {p.clue}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent transition group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-ink-2">
                    Soluzione: {p.answer}
                  </span>
                  <span className="mt-2 block text-sm font-medium text-accent">
                    Vedi la soluzione
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <a
              href="/soluzioni-cruciverba/definizioni/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/soluzioni-cruciverba/definizioni/');
              }}
              className="font-medium text-accent underline"
            >
              Tutte le definizioni in ordine alfabetico
            </a>
          </p>
        </section>
      )}
    </div>
  );
};
