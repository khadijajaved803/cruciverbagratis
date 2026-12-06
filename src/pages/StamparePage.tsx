import React, { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PrintableSheet } from '../components/PrintableSheet';
import { STAMPARE_ARTICLE_HTML } from '../data/stampareArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { PUZZLES, type Puzzle } from '../data/puzzles';
import { KIDS_PUZZLES } from '../data/kidsPuzzles';

type Level = 'facile' | 'medio' | 'difficile';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'facile', label: 'Facile' },
  { id: 'medio', label: 'Medio' },
  { id: 'difficile', label: 'Difficile' },
];

function puzzleFor(level: Level, date: Date): Puzzle {
  const start = new Date(date.getFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start.getTime()) / 86400000);
  const list = PUZZLES.filter((p) => p.level === level);
  return list[((doy % list.length) + list.length) % list.length];
}

interface PageProps {
  onNavigate: (path: string) => void;
}

type SheetChoice =
  | { kind: 'giorno'; level: Level }
  | { kind: 'bambini'; theme: number };

const { h1: STAMPARE_H1, rest: STAMPARE_REST } = splitArticleH1(STAMPARE_ARTICLE_HTML);
const { items: STAMPARE_FAQ, rest: STAMPARE_BODY, sectionId: STAMPARE_FAQ_ID } = splitArticleFaq(STAMPARE_REST);

export const StamparePage: React.FC<PageProps> = ({ onNavigate }) => {
  const [choice, setChoice] = useState<SheetChoice>({ kind: 'giorno', level: 'medio' });
  const today = useMemo(() => new Date(), []);

  const dateLabel = today.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const sheet = useMemo(() => {
    if (choice.kind === 'giorno') {
      const puzzle = puzzleFor(choice.level, today);
      return {
        puzzle,
        title: `Cruciverba del giorno — ${dateLabel} — ${
          LEVELS.find((l) => l.id === choice.level)?.label
        }`,
      };
    }
    const puzzle = KIDS_PUZZLES[choice.theme];
    return { puzzle, title: `Cruciverba per bambini — ${puzzle.theme}` };
  }, [choice, today, dateLabel]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba da stampare: scarica PDF gratis con soluzioni facili"
        description="Cruciverba da stampare: scarica il PDF gratis, stampa schemi facili con le definizioni, soluzione a parte."
        canonicalPath="/cruciverba-da-stampare/"
      schemaJson={faqSchema(STAMPARE_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: STAMPARE_H1 }} />
      <div className="no-print">
        <p className="text-sm text-ink-2">
          Scegli uno schema e stampalo: la prima pagina ha la griglia vuota e le definizioni, la
          seconda la soluzione. Gratis, senza registrazione.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Schema da stampare">
          <span className="text-sm font-medium text-ink">Del giorno:</span>
          {LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setChoice({ kind: 'giorno', level: l.id })}
              aria-pressed={choice.kind === 'giorno' && choice.level === l.id}
              className={`rounded-full border px-4 py-1.5 text-sm ${
                choice.kind === 'giorno' && choice.level === l.id
                  ? 'border-ink bg-ink font-medium text-paper'
                  : 'border-ink/20 text-ink-2 hover:text-ink'
              }`}
            >
              {l.label}
            </button>
          ))}
          <span className="ml-2 text-sm font-medium text-ink">Per bambini:</span>
          {KIDS_PUZZLES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setChoice({ kind: 'bambini', theme: i })}
              aria-pressed={choice.kind === 'bambini' && choice.theme === i}
              className={`rounded-full border px-4 py-1.5 text-sm ${
                choice.kind === 'bambini' && choice.theme === i
                  ? 'border-ink bg-ink font-medium text-paper'
                  : 'border-ink/20 text-ink-2 hover:text-ink'
              }`}
            >
              {p.theme}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="mt-4 flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
        >
          <Printer size={16} /> Stampa questo schema
        </button>
        <p className="mt-2 text-xs text-ink-3">
          Per salvarlo in PDF, nella finestra di stampa scegli "Salva come PDF" invece della
          stampante.
        </p>
      </div>

      <div className="mt-8">
        <PrintableSheet puzzle={sheet.puzzle} title={sheet.title} />
      </div>

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: STAMPARE_BODY }}
      />

      <FaqAccordion items={STAMPARE_FAQ} sectionId={STAMPARE_FAQ_ID} />

      <p className="no-print mt-12 leading-relaxed text-ink-2">
        Preferisci giocare sullo schermo? Gioca al{' '}
        <button type="button" onClick={() => onNavigate('/cruciverba/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
