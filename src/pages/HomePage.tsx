import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { HOME_ARTICLE_HTML } from '../data/homeArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroCrossword } from '../components/HeroCrossword';
import { LEVELS, puzzleFor, storeLevel, type Level } from '../lib/dailyPuzzle';

const { h1: HOME_H1, rest: HOME_REST } = splitArticleH1(HOME_ARTICLE_HTML);
const { items: HOME_FAQ, rest: HOME_BODY, sectionId: HOME_FAQ_ID } = splitArticleFaq(HOME_REST);
// The hero headline IS the article H1: same text, single source.
const HOME_H1_TEXT = HOME_H1.replace(/<[^>]+>/g, '');

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const today = useMemo(() => new Date(), []);
  const dateLabel = today.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const playLevel = (level: Level) => {
    storeLevel(level);
    onNavigate('/cruciverba/');
  };

  const scrollToHowTo = () => {
    document.getElementById('come-si-gioca')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6 lg:px-8">
      <SEOHead
        title="Cruciverba online gratis: parole crociate del giorno facili per adulti"
        description="Cruciverba online gratis: gioca ogni giorno, facile, medio e difficile, senza app e senza registrazione."
        canonicalPath="/"
        type="website"
      schemaJson={faqSchema(HOME_FAQ)}
      />

      <section aria-label="Cruciverba del giorno" className="pb-2 pt-4 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="tnum text-[13px] font-medium tracking-wide text-accent">
              {`Cruciverba del giorno — ${dateLabel}`}
            </p>
            <h1 className="mt-3 max-w-[720px] font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
              {HOME_H1_TEXT}
            </h1>
            <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-ink-2">
              Il cruciverba del giorno ti aspetta. Ogni mattina un nuovo schema in italiano,
              facile, medio e difficile. Gratis, senza app e senza registrazione, sul computer e
              sul telefono.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/cruciverba/')}
                className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-medium text-white hover:bg-accent-dark"
              >
                Gioca ora <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={scrollToHowTo}
                className="rounded-lg border border-ink/15 bg-surface px-5 py-3 text-base text-ink hover:bg-raised"
              >
                Come si gioca
              </button>
            </div>
          </div>
          <HeroCrossword onPlay={() => onNavigate('/cruciverba/')} />
        </div>
      </section>

      <section aria-label="Scegli il livello" className="mt-8">
        <h2 className="font-display text-xl font-semibold text-ink">Scegli il livello di oggi</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => {
            const p = puzzleFor(l.id, today);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => playLevel(l.id)}
                className="group rounded-xl border border-ink/15 bg-surface p-5 text-left shadow-sm transition hover:border-ink/30 hover:bg-raised"
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-ink">{l.label}</span>
                  <ArrowRight
                    size={18}
                    className="text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </span>
                <span className="tnum mt-1 block text-sm text-ink-2">
                  {`${p.size} × ${p.size} · ${p.words.length} definizioni`}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-2">
                  {l.id === 'facile'
                    ? 'Parole corte e definizioni semplici, per cominciare.'
                    : l.id === 'medio'
                      ? 'Lo schema del giorno, per chi gioca ogni giorno.'
                      : 'Griglia grande e tante parole, per i più bravi.'}
                </span>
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
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: HOME_BODY }}
      />

      <FaqAccordion items={HOME_FAQ} sectionId={HOME_FAQ_ID} />
    </div>
  );
};
