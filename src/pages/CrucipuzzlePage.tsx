import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { WordSearchGame } from '../components/WordSearchGame';
import { CRUCIPUZZLE_ARTICLE_HTML } from '../data/crucipuzzleArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { WORD_THEMES } from '../data/wordSearchWords';

type Level = 'facile' | 'medio' | 'difficile';

const LEVELS: { id: Level; label: string; size: number; words: number }[] = [
  { id: 'facile', label: 'Facile', size: 8, words: 6 },
  { id: 'medio', label: 'Medio', size: 10, words: 10 },
  { id: 'difficile', label: 'Difficile', size: 13, words: 15 },
];

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CRUCIPUZZLE_H1, rest: CRUCIPUZZLE_REST } = splitArticleH1(CRUCIPUZZLE_ARTICLE_HTML);
const { items: CRUCIPUZZLE_FAQ, rest: CRUCIPUZZLE_BODY, sectionId: CRUCIPUZZLE_FAQ_ID } = splitArticleFaq(CRUCIPUZZLE_REST);

export const CrucipuzzlePage: React.FC<PageProps> = ({ onNavigate }) => {
  const [level, setLevel] = useState<Level>('medio');
  const [themeId, setThemeId] = useState('animali');
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1_000_000));

  const levelCfg = LEVELS.find((l) => l.id === level)!;
  const theme = WORD_THEMES.find((t) => t.id === themeId)!;
  const newGame = useMemo(() => () => setSeed((s) => s + 1), []);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruci puzzle: crucipuzzle gratis e parole intrecciate per adulti"
        description="Cruci puzzle: cerca le parole nascoste nella griglia, online gratis e da stampare, per adulti e bambini."
        canonicalPath="/crucipuzzle/"
        type="article"
      schemaJson={faqSchema(CRUCIPUZZLE_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: CRUCIPUZZLE_H1 }} />
      <p className="leading-relaxed text-ink-2">
        Trova le parole nascoste nella griglia: trascina il dito o il mouse dalla prima
        all'ultima lettera, in orizzontale, in verticale o in diagonale. Gratis, senza
        registrazione.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Livello">
        <span className="text-sm font-medium text-ink">Livello:</span>
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLevel(l.id)}
            aria-pressed={level === l.id}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              level === l.id
                ? 'border-ink bg-ink font-medium text-paper'
                : 'border-ink/20 text-ink-2 hover:text-ink'
            }`}
          >
            {l.label}
          </button>
        ))}
        <span className="ml-2 text-sm font-medium text-ink">Tema:</span>
        {WORD_THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setThemeId(t.id)}
            aria-pressed={themeId === t.id}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              themeId === t.id
                ? 'border-ink bg-ink font-medium text-paper'
                : 'border-ink/20 text-ink-2 hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-[440px]">
        <WordSearchGame
          words={theme.words}
          size={levelCfg.size}
          wordCount={levelCfg.words}
          seed={seed}
          onNewGame={newGame}
        />
      </div>

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: CRUCIPUZZLE_BODY }}
      />

      <FaqAccordion items={CRUCIPUZZLE_FAQ} sectionId={CRUCIPUZZLE_FAQ_ID} />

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
