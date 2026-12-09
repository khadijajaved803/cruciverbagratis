import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { KIDS_WORDS, type KidsThemeId } from '../data/kidsPuzzles';
import { BAMBINI_ARTICLE_HTML } from '../data/bambiniArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { PrintableSheet } from '../components/PrintableSheet';
import { kidsPuzzleFor } from '../lib/dailyPuzzle';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: BAMBINI_H1, rest: BAMBINI_REST } = splitArticleH1(BAMBINI_ARTICLE_HTML);
const { items: BAMBINI_FAQ, rest: BAMBINI_BODY, sectionId: BAMBINI_FAQ_ID } = splitArticleFaq(BAMBINI_REST);

const THEME_IDS = Object.keys(KIDS_WORDS) as KidsThemeId[];

export const BambiniPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [themeIdx, setThemeIdx] = useState(0);
  const themeId = THEME_IDS[themeIdx];
  const today = useMemo(() => new Date(), []);
  // A new puzzle every day for the chosen theme, with the picture clues.
  const puzzle = useMemo(() => kidsPuzzleFor(themeId, today), [themeId, today]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba per bambini: giochi facili da stampare online gratis"
        description="Cruciverba per bambini: parole corte e familiari, griglia piccola e definizioni semplici, online gratis, in PDF."
        canonicalPath="/cruciverba-per-bambini/"
        type="article"
      schemaJson={faqSchema(BAMBINI_FAQ)}
      />
      <div className="article-content no-print" dangerouslySetInnerHTML={{ __html: BAMBINI_H1 }} />
      <p className="no-print text-sm text-ink-2">
        Parole corte e familiari, definizioni semplici, griglia piccola: tre schemi gratis, uno
        per tema, da giocare qui o da stampare. Ogni giorno uno schema nuovo.
      </p>

      <div className="no-print mt-4 flex flex-wrap gap-2" role="group" aria-label="Tema">
        {THEME_IDS.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => setThemeIdx(i)}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              themeIdx === i
                ? 'border-ink bg-ink font-medium text-paper'
                : 'border-ink/20 text-ink-2 hover:text-ink'
            }`}
          >
            {KIDS_WORDS[id].label}
          </button>
        ))}
      </div>

      <div className="no-print mt-6">
        <CrosswordGame
          puzzle={puzzle}
          dateLabel={puzzle.theme}
          puzzleDate={today}
          onPlayTomorrow={() => setThemeIdx((themeIdx + 1) % THEME_IDS.length)}
          trackStreak={false}
          nextLabel="Un altro tema"
        />
      </div>

      <div className="print-only">
        <PrintableSheet
          puzzle={puzzle}
          title={`Cruciverba per bambini — ${puzzle.theme}`}
        />
      </div>

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: BAMBINI_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={BAMBINI_FAQ} sectionId={BAMBINI_FAQ_ID} />
      </div>

      <p className="no-print mt-12 leading-relaxed text-ink-2">
        Vuoi un cruciverba più difficile? Gioca al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
