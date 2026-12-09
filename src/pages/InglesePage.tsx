import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { INGLESE_ARTICLE_HTML } from '../data/ingleseArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { PrintableSheet } from '../components/PrintableSheet';
import { englishPuzzleFor } from '../lib/dailyPuzzle';

type Level = 'facile' | 'medio' | 'difficile';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: INGLESE_H1, rest: INGLESE_REST } = splitArticleH1(INGLESE_ARTICLE_HTML);
const { items: INGLESE_FAQ, rest: INGLESE_BODY, sectionId: INGLESE_FAQ_ID } = splitArticleFaq(INGLESE_REST);

export const InglesePage: React.FC<PageProps> = ({ onNavigate }) => {
  const [level, setLevel] = useState<Level>('facile');
  const today = useMemo(() => new Date(), []);
  const puzzle = useMemo(() => englishPuzzleFor(level, today), [level, today]);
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
        title="Cruciverba inglese facile: parole crociate online in inglese gratis"
        description="Cruciverba inglese facile: gioca gratis ogni giorno online, con definizioni in italiano e risposte in inglese."
        canonicalPath="/cruciverba-in-inglese/"
        type="article"
      schemaJson={faqSchema(INGLESE_FAQ)}
      />
      <div className="article-content no-print" dangerouslySetInnerHTML={{ __html: INGLESE_H1 }} />
      <p className="no-print leading-relaxed text-ink-2">
        Le definizioni sono in italiano, le risposte in inglese: impari le parole giocando.
        Gratis, senza registrazione, la partita si salva in questo browser.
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
          title={`Cruciverba inglese facile — ${dateLabel} — ${LEVELS.find((l) => l.id === level)?.label ?? level}`}
        />
      </div>

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: INGLESE_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={INGLESE_FAQ} sectionId={INGLESE_FAQ_ID} />
      </div>

      <p className="no-print mt-12 leading-relaxed text-ink-2">
        Preferisci giocare in italiano? Gioca al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
