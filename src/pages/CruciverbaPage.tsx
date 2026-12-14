import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { CrosswordGame } from '../components/CrosswordGame';
import { FaqAccordion } from '../components/FaqAccordion';
import { PrintableSheet } from '../components/PrintableSheet';
import { CRUCIVERBA_ARTICLE_HTML } from '../data/cruciverbaArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { DailyArchive, pastArchiveDays } from '../components/DailyArchive';
import {
  LEVELS,
  addDays,
  puzzleFor,
  storedLevel,
  type Level,
} from '../lib/dailyPuzzle';

interface CruciverbaPageProps {
  onNavigate: (path: string) => void;
}

// The game page has its own article now (content writer, main keyword
// "cruciverba online"); its H1 goes at the top, the rest below the game.
const { h1: CRUCIVERBA_H1, rest: CRUCIVERBA_REST } = splitArticleH1(CRUCIVERBA_ARTICLE_HTML);
// The H1 text (without tags) — the page heading adds today's date after it,
// so date searches find the daily puzzle.
const CRUCIVERBA_H1_TEXT = CRUCIVERBA_H1.replace(/<[^>]+>/g, '');
const { items: CRUCIVERBA_FAQ, rest: CRUCIVERBA_BODY, sectionId: CRUCIVERBA_FAQ_ID } =
  splitArticleFaq(CRUCIVERBA_REST);

export const CruciverbaPage: React.FC<CruciverbaPageProps> = () => {
  const [level, setLevel] = useState<Level>(() => storedLevel() ?? 'medio');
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

  const archiveDays = useMemo(() => pastArchiveDays(today), [today]);
  // L'archivio mostra gli ultimi 30 giorni passati (oggi escluso); la data
  // scelta diventa lo spostamento in giorni da oggi. Le date vanno
  // confrontate a mezzanotte locale: `today` ha l'orario corrente, mentre
  // la data scelta è a mezzanotte, e senza normalizzare la differenza in
  // giorni si arrotonda al giorno sbagliato (es. alle 21:48 il 5 dicembre
  // dista -2,91 giorni e diventa -3 invece di -2).
  const selectArchiveDay = (d: Date) => {
    const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    setOffset(Math.round((startOfDay(d).getTime() - startOfDay(today).getTime()) / 86400000));
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6 lg:px-8">
      <SEOHead
        title="Cruciverba online del giorno: Parole crociate facili per adulti"
        description="Cruciverba online gratis: il cruciverba del giorno, facile, medio e difficile, con archivio di 30 giorni e stampa."
        canonicalPath="/cruciverba/"
        type="article"
        schemaJson={faqSchema(CRUCIVERBA_FAQ)}
      />

      <div className="article-content no-print">
        <h1>{CRUCIVERBA_H1_TEXT}</h1>
      </div>
      <p className="no-print mt-1 text-sm font-medium text-ink-2">
        <ClientDate label={dateLabel} />
        {offset < 0 && (
          <span className="font-medium text-accent"> · Partita dell'archivio: non assegna punti.</span>
        )}
        {offset > 0 && (
          <span className="font-medium text-accent"> · Anteprima di domani: non assegna punti, e quello che fai qui non compare nel gioco di domani.</span>
        )}
      </p>
      <p className="no-print mt-1 text-sm leading-relaxed text-ink-2">
        Tre livelli, un nuovo schema ogni giorno. Tocca una casella e scrivi, gratis e senza
        registrazione.
      </p>
      <p className="no-print tnum mt-2 text-[13px] text-ink-2">
        {`Difficoltà: ${level} · ${puzzle.size} × ${puzzle.size} · ${puzzle.words.length} definizioni`}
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

      <div className="no-print mt-4">
        <CrosswordGame
          puzzle={puzzle}
          dateLabel={dateLabel}
          puzzleDate={puzzleDate}
          onPlayTomorrow={() => setOffset(offset === 0 ? 1 : 0)}
          nextLabel={offset === 0 ? undefined : 'Torna al gioco di oggi'}
          trackStreak={offset === 0}
          isArchive={offset < 0}
          isPreview={offset > 0}
          level={level}
          threeColumn
        />
      </div>

      <div className="print-only">
        <PrintableSheet
          puzzle={puzzle}
          title={`Cruciverba del giorno — ${dateLabel} — ${LEVELS.find((l) => l.id === level)?.label ?? level}`}
        />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={offset === 0 ? null : puzzleDate}
        onSelect={selectArchiveDay}
        onToday={() => setOffset(0)}
      />

      <div
        className="article-content no-print mt-12"
        dangerouslySetInnerHTML={{ __html: CRUCIVERBA_BODY }}
      />

      <div className="no-print">
        <FaqAccordion items={CRUCIVERBA_FAQ} sectionId={CRUCIVERBA_FAQ_ID} />
      </div>

      <div aria-hidden="true" className="no-print h-64 lg:hidden" />
    </div>
  );
};
