import React, { useMemo } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CLUE_PAGES, type CluePageData } from '../data/cluePages';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  page: CluePageData;
  onNavigate: (path: string) => void;
}

// Pagina soluzione per una singola definizione, sotto /soluzioni-cruciverba/.
// Il testo viene dall'articolo finalizzato con la skill seo_content_writer
// (src/data/cluePages.ts, generato): qui si aggiunge solo la cornice, la
// FAQ a fisarmonica e i link alle altre definizioni risolte.
export const CluePage: React.FC<PageProps> = ({ page, onNavigate }) => {
  const { h1, rest } = useMemo(() => splitArticleH1(page.html), [page.html]);
  const { items: faq, rest: body, sectionId } = useMemo(
    () => splitArticleFaq(rest),
    [rest],
  );
  // Vicine in ordine di pubblicazione (4 prima, 4 dopo): così la sezione
  // smette di cambiare pochi giorni dopo la pubblicazione e la pagina
  // indicizzata non viene più modificata a ogni nuova definizione.
  const index = CLUE_PAGES.findIndex((p) => p.slug === page.slug);
  const others = CLUE_PAGES.filter(
    (_, i) => i !== index && Math.abs(i - index) <= 4,
  );

  const crumbLink = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title={page.title}
        description={page.description}
        canonicalPath={`/soluzioni-cruciverba/${page.slug}/`}
        type="article"
        schemaJson={faqSchema(faq)}
      />
      <nav aria-label="Percorso" className="mb-4 text-sm text-ink-2">
        <a href="/" onClick={crumbLink('/')} className="hover:text-accent">
          Home
        </a>
        <span aria-hidden="true"> / </span>
        <a
          href="/soluzioni-cruciverba/"
          onClick={crumbLink('/soluzioni-cruciverba/')}
          className="hover:text-accent"
        >
          Soluzioni cruciverba
        </a>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{page.clue}</span>
      </nav>
      <div className="article-content" dangerouslySetInnerHTML={{ __html: h1 }} />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: body }} />
      <FaqAccordion items={faq} sectionId={sectionId} />

      <section aria-label="Altre definizioni risolte" className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Altre definizioni risolte
        </h2>
        {others.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <a
                  href={`/soluzioni-cruciverba/${p.slug}/`}
                  onClick={crumbLink(`/soluzioni-cruciverba/${p.slug}/`)}
                  className="block rounded-xl border border-ink/15 bg-surface px-5 py-4 transition hover:border-accent/40"
                >
                  <span className="block font-display text-[17px] font-semibold leading-snug text-ink">
                    {p.clue}
                  </span>
                  <span className="mt-1 block text-sm text-ink-2">
                    Soluzione: {p.answer}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 leading-relaxed text-ink-2">
            Ogni giorno aggiungiamo una definizione risolta, dalla più cercata
            in giù. Intanto il risolutore per lettere è nella pagina delle{' '}
            <a
              href="/soluzioni-cruciverba/"
              onClick={crumbLink('/soluzioni-cruciverba/')}
              className="text-accent underline"
            >
              soluzioni cruciverba
            </a>
            .
          </p>
        )}
      </section>
    </div>
  );
};
