import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { WordleGame } from '../components/WordleGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { PAROLA_DEL_GIORNO_ARTICLE_HTML } from '../data/parolaDelGiornoArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: PAROLA_H1, rest: PAROLA_REST } = splitArticleH1(PAROLA_DEL_GIORNO_ARTICLE_HTML);
const { items: PAROLA_FAQ, rest: PAROLA_BODY, sectionId: PAROLA_FAQ_ID } = splitArticleFaq(PAROLA_REST);

export const ParolaDelGiornoPage: React.FC<PageProps> = ({ onNavigate }) => {
  const today = useMemo(() => new Date(), []);
  const todayKey = todayStr(today);
  const [gameDate, setGameDate] = useState(today);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const dateLabel = formatItalianDate(gameDate);
  const archiveDays = useMemo(() => pastArchiveDays(today), [today]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Wordle italiano: parola del giorno gioco in 5 lettere, senza limiti"
        description="Wordle italiano: parola del giorno in 5 lettere, parole in italiano, senza limiti, infinito e al contrario, 6 lettere."
        canonicalPath="/parola-del-giorno/"
        type="article"
        schemaJson={faqSchema(PAROLA_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: PAROLA_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Indovina la parola italiana di 5 lettere in 6 tentativi. Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <WordleGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: PAROLA_BODY }}
      />

      <FaqAccordion items={PAROLA_FAQ} sectionId={PAROLA_FAQ_ID} />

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
