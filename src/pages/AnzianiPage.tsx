import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { ANZIANI_ARTICLE_HTML } from '../data/anzianiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { PrintableSheet } from '../components/PrintableSheet';
import { seniorPuzzleFor } from '../lib/dailyPuzzle';

type Level = 'facile' | 'medio' | 'difficile';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: ANZIANI_H1, rest: ANZIANI_REST } = splitArticleH1(ANZIANI_ARTICLE_HTML);
const { items: ANZIANI_FAQ, rest: ANZIANI_BODY, sectionId: ANZIANI_FAQ_ID } = splitArticleFaq(ANZIANI_REST);

export const AnzianiPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [level, setLevel] = useState<Level>('facile');
  const today = useMemo(() => new Date(), []);
  const puzzle = useMemo(() => seniorPuzzleFor(level, today), [level, today]);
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
        title="Cruciverba anziani: facilitati per anziani, con soluzioni online"
        description="Cruciverba anziani: gioca online gratis ogni giorno, schemi facili e soluzioni complete, da stampare in PDF."
        canonicalPath="/cruciverba-per-anziani/"
        type="article"
      schemaJson={faqSchema(ANZIANI_FAQ)}
      />
      <div className="article-content no-print" dangerouslySetInnerHTML={{ __html: ANZIANI_H1 }} />
      <p className="no-print leading-relaxed text-ink-2">
        Parole familiari, definizioni corte e caratteri grandi: uno schema facile ogni giorno,
        gratis e senza registrazione. La partita si salva in questo browser.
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
          largeText
        />
      </div>

      <div className="print-only">
        <PrintableSheet
          puzzle={puzzle}
          title={`Cruciverba per anziani — ${dateLabel} — ${LEVELS.find((l) => l.id === level)?.label ?? level}`}
        />
      </div>

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: ANZIANI_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={ANZIANI_FAQ} sectionId={ANZIANI_FAQ_ID} />
      </div>

      <p className="no-print mt-12 leading-relaxed text-ink-2">
        Vuoi stamparlo? Vai alla pagina dei{' '}
        <button
          type="button"
          onClick={() => onNavigate('/cruciverba-da-stampare/')}
          className="text-accent underline"
        >
          cruciverba da stampare
        </button>
        .
      </p>
    </div>
  );
};
