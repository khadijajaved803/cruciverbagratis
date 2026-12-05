import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { KIDS_PUZZLES } from '../data/kidsPuzzles';
import { BAMBINI_ARTICLE_HTML } from '../data/bambiniArticle';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const BambiniPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [themeIdx, setThemeIdx] = useState(0);
  const puzzle = KIDS_PUZZLES[themeIdx];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba per bambini: giochi facili da stampare online gratis"
        description="Cruciverba per bambini: parole corte e familiari, griglia piccola e definizioni semplici, online gratis."
        canonicalPath="/cruciverba-per-bambini/"
      />
      <p className="text-sm text-ink-2">
        Parole corte e familiari, definizioni semplici, griglia piccola: tre schemi gratis, uno
        per tema, da giocare qui o da stampare.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Tema">
        {KIDS_PUZZLES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setThemeIdx(i)}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              themeIdx === i
                ? 'border-ink bg-ink font-medium text-paper'
                : 'border-ink/20 text-ink-2 hover:text-ink'
            }`}
          >
            {p.theme}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <CrosswordGame
          puzzle={puzzle}
          dateLabel={puzzle.theme}
          puzzleDate={new Date()}
          onPlayTomorrow={() => setThemeIdx((themeIdx + 1) % KIDS_PUZZLES.length)}
          trackStreak={false}
          nextLabel="Un altro tema"
        />
      </div>

      <div
        className="article-content mx-auto mt-12 max-w-[720px]"
        dangerouslySetInnerHTML={{ __html: BAMBINI_ARTICLE_HTML }}
      />

      <p className="mx-auto mt-12 max-w-[720px] leading-relaxed text-ink-2">
        Vuoi un cruciverba più difficile? Gioca al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
