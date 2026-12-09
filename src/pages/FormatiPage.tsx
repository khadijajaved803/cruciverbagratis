import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { FORMATI_ARTICLE_HTML } from '../data/formatiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { PrintableSheet } from '../components/PrintableSheet';
import { liberoPuzzleFor } from '../lib/dailyPuzzle';

type Level = 'facile' | 'medio' | 'difficile';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: FORMATI_H1, rest: FORMATI_REST } = splitArticleH1(FORMATI_ARTICLE_HTML);
const { items: FORMATI_FAQ, rest: FORMATI_BODY, sectionId: FORMATI_FAQ_ID } = splitArticleFaq(FORMATI_REST);

export const FormatiPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [level, setLevel] = useState<Level>('facile');
  const today = useMemo(() => new Date(), []);
  const puzzle = useMemo(() => liberoPuzzleFor(level, today), [level, today]);
  const dateLabel = today.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const nextLevel = () => {
    const idx = LEVELS.findIndex((l) => l.id === level);
    setLevel(LEVELS[(idx + 1) % LEVELS.length].id);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Parole crociate a schema libero: crittografate, autodefiniti online"
        description="Parole crociate a schema libero: gioca gratis online, con senza schema, crittografate, sillabico e autodefiniti."
        canonicalPath="/cruciverba-schema-libero/"
        type="article"
      schemaJson={faqSchema(FORMATI_FAQ)}
      />
      <div className="article-content no-print" dangerouslySetInnerHTML={{ __html: FORMATI_H1 }} />
      <p className="no-print leading-relaxed text-ink-2">
        Lo schema libero non ha simmetria fissa: le caselle nere sono dove le ha messe
        l'autore, e le parole si incrociano in modi nuovi. Gratis, senza registrazione, la
        partita si salva in questo browser.
      </p>

      <div className="no-print mt-4 inline-flex rounded-lg border border-ink/15 bg-surface p-1" role="group" aria-label="Livello">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLevel(l.id)}
            aria-pressed={level === l.id}
            className={`rounded-md px-4 py-1.5 text-sm ${
              level === l.id ? 'bg-ink font-medium text-paper' : 'text-ink-2 hover:text-ink'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="no-print mt-6">
        <CrosswordGame
          puzzle={puzzle}
          dateLabel={dateLabel}
          puzzleDate={today}
          onPlayTomorrow={nextLevel}
          trackStreak={false}
          nextLabel="Un altro schema"
        />
      </div>

      <div className="print-only">
        <PrintableSheet
          puzzle={puzzle}
          title={`Parole crociate a schema libero — ${dateLabel} — ${LEVELS.find((l) => l.id === level)?.label ?? level}`}
        />
      </div>

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: FORMATI_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={FORMATI_FAQ} sectionId={FORMATI_FAQ_ID} />
      </div>

      <p className="no-print mt-12 leading-relaxed text-ink-2">
        Vuoi creare uno schema tutto tuo? Vai alla pagina{' '}
        <button
          type="button"
          onClick={() => onNavigate('/crea-cruciverba-online/')}
          className="text-accent underline"
        >
          crea cruciverba online
        </button>
        .
      </p>
    </div>
  );
};
