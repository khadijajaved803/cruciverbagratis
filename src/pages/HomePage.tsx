import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { HOME_ARTICLE_HTML } from '../data/homeArticle';
import { PUZZLES, type Puzzle } from '../data/puzzles';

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

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [level, setLevel] = useState<Level>('medio');
  const [offset, setOffset] = useState(0);

  const today = useMemo(() => new Date(), []);
  const puzzleDate = useMemo(() => addDays(today, offset), [today, offset]);
  const puzzle = useMemo(() => puzzleFor(level, puzzleDate), [level, puzzleDate]);

  const dateLabel = puzzleDate.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const archiveDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => addDays(today, -i));
  }, [today]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8 lg:px-8">
      <SEOHead
        title="Cruciverba online gratis: parole crociate del giorno facili"
        description="Cruciverba online gratis: gioca ogni giorno, facile, medio e difficile, senza app e senza registrazione."
        canonicalPath="/"
        type="website"
      />

      <p className="font-display text-[28px] font-semibold leading-tight text-ink sm:text-[32px]">
        Cruciverba del giorno — {dateLabel}
      </p>
      <p className="tnum mt-2 text-[13px] text-ink-2">
        Difficoltà: {level} · {puzzle.size} × {puzzle.size} · {puzzle.words.length} definizioni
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

      <div className="mt-6">
        <CrosswordGame
          puzzle={puzzle}
          dateLabel={dateLabel}
          puzzleDate={puzzleDate}
          onPlayTomorrow={() => setOffset(1)}
        />
      </div>

      <section className="no-print mt-10" aria-label="Archivio">
        <h2 className="font-display text-xl font-semibold text-ink">Archivio dei giorni passati</h2>
        <p className="mt-1 text-sm text-ink-2">
          Gli ultimi 7 giorni, sempre gratis. Scegli un giorno e gioca il suo cruciverba.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {archiveDays.map((d, i) => {
            const off = -i;
            const label = d.toLocaleDateString('it-IT', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
            });
            return (
              <button
                key={d.toISOString()}
                type="button"
                onClick={() => setOffset(off)}
                aria-pressed={offset === off}
                className={`tnum rounded-lg border px-3 py-2 text-sm ${
                  offset === off
                    ? 'border-accent bg-accent text-white'
                    : 'border-ink/15 bg-surface text-ink hover:bg-raised'
                }`}
              >
                {i === 0 ? `Oggi · ${label}` : label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="no-print mt-10" aria-label="Altri giochi">
        <h2 className="font-display text-xl font-semibold text-ink">Altri giochi di parole</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('/crucipuzzle/')}
            className="rounded-xl border border-ink/15 bg-surface p-4 text-left hover:bg-raised md:col-span-1"
          >
            <span className="font-display text-base font-semibold text-ink">Crucipuzzle</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-2">
              Trova le parole nascoste nella griglia, ogni giorno un nuovo schema.
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/crea-cruciverba-online/')}
            className="rounded-xl border border-ink/15 bg-surface p-4 text-left hover:bg-raised"
          >
            <span className="font-display text-base font-semibold text-ink">Crea cruciverba</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-2">
              Scrivi le parole e le definizioni: il generatore crea la griglia.
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/soluzioni-cruciverba/')}
            className="rounded-xl border border-ink/15 bg-surface p-4 text-left hover:bg-raised"
          >
            <span className="font-display text-base font-semibold text-ink">Soluzioni</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-2">
              Bloccato su una definizione? Trova la parola con le lettere che hai.
            </span>
          </button>
        </div>
      </section>

      <div
        className="article-content mx-auto mt-12 max-w-[720px]"
        dangerouslySetInnerHTML={{ __html: HOME_ARTICLE_HTML }}
      />

      <div aria-hidden="true" className="h-64 lg:hidden" />
    </div>
  );
};
