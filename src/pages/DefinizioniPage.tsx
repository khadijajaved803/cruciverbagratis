import React, { useMemo } from 'react';
import { SEOHead } from '../components/SEOHead';
import { DEFINIZIONI_ARTICLE_HTML } from '../data/definizioniArticle';
import { CLUE_PAGES } from '../data/cluePages';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const firstLetter = (clue: string): string =>
  clue
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .charAt(0)
    .toUpperCase();

// Indice alfabetico di tutte le definizioni risolte, sotto la hub soluzioni.
// La lista si genera dal registro (src/data/cluePages.ts): ogni nuova pagina
// definizione entra da sola nella sua lettera, senza modifiche a mano.
// Il testo viene dall'articolo finalizzato con la skill seo_content_writer;
// la lista viva viene inserita dopo la sezione "Indice alfabetico".
export const DefinizioniPage: React.FC<PageProps> = ({ onNavigate }) => {
  const { h1, rest } = useMemo(
    () => splitArticleH1(DEFINIZIONI_ARTICLE_HTML),
    [],
  );
  const { before, after } = useMemo(() => {
    const marker = '<h2 id="indice-alfabetico">';
    const start = rest.indexOf(marker);
    if (start === -1) return { before: rest, after: '' };
    const next = rest.indexOf('<h2 ', start + marker.length);
    if (next === -1) return { before: rest, after: '' };
    return { before: rest.slice(0, next), after: rest.slice(next) };
  }, [rest]);
  const { items: faq, rest: afterBody, sectionId } = useMemo(
    () => splitArticleFaq(after),
    [after],
  );

  const groups = useMemo(() => {
    const map = new Map<string, typeof CLUE_PAGES>();
    for (const page of CLUE_PAGES) {
      const letter = firstLetter(page.clue);
      const list = map.get(letter) ?? [];
      list.push(page);
      map.set(letter, list);
    }
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b, 'it'))
      .map(([letter, pages]) => ({
        letter,
        pages: [...pages].sort((a, b) => a.clue.localeCompare(b.clue, 'it')),
      }));
  }, []);

  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Definizioni cruciverba gratis: soluzioni per definizioni online"
        description="Definizioni cruciverba risolte dalla A alla Z, con risposta, lettere, schema e significato. Gratis, senza account."
        canonicalPath="/soluzioni-cruciverba/definizioni/"
        type="article"
        schemaJson={faqSchema(faq)}
      />
      <nav aria-label="Percorso" className="mb-4 text-sm text-ink-2">
        <a href="/" onClick={go('/')} className="hover:text-accent">
          Home
        </a>
        <span aria-hidden="true"> / </span>
        <a
          href="/soluzioni-cruciverba/"
          onClick={go('/soluzioni-cruciverba/')}
          className="hover:text-accent"
        >
          Soluzioni cruciverba
        </a>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">Definizioni</span>
      </nav>
      <div className="article-content" dangerouslySetInnerHTML={{ __html: h1 }} />
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: before }}
      />

      <p className="mt-2 text-sm text-ink-2">
        {CLUE_PAGES.length}{' '}
        {CLUE_PAGES.length === 1
          ? 'definizione risolta finora'
          : 'definizioni risolte finora'}
        , una nuova ogni giorno.
      </p>
      <nav aria-label="Lettere" className="mt-4 flex flex-wrap gap-2">
        {groups.map(({ letter }) => (
          <a
            key={letter}
            href={`#lettera-${letter.toLowerCase()}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/15 bg-surface font-display text-[17px] font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
          >
            {letter}
          </a>
        ))}
      </nav>

      {groups.map(({ letter, pages }) => (
        <section
          key={letter}
          id={`lettera-${letter.toLowerCase()}`}
          aria-label={`Definizioni che iniziano con la lettera ${letter}`}
          className="mt-8 scroll-mt-24"
        >
          <h3 className="font-display text-xl font-semibold text-ink">
            {letter}
          </h3>
          <ul className="mt-3 divide-y divide-ink/10 rounded-xl border border-ink/15 bg-surface">
            {pages.map((page) => (
              <li key={page.slug}>
                <a
                  href={`/soluzioni-cruciverba/${page.slug}/`}
                  onClick={go(`/soluzioni-cruciverba/${page.slug}/`)}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 px-5 py-3 transition hover:bg-raised"
                >
                  <span className="font-medium text-ink">{page.clue}</span>
                  <span className="text-sm text-ink-2">{page.answer}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div
        className="article-content mt-10"
        dangerouslySetInnerHTML={{ __html: afterBody }}
      />
      <FaqAccordion items={faq} sectionId={sectionId} />
    </div>
  );
};
