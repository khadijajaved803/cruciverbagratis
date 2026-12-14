import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { SpellingBeeGame } from '../components/SpellingBeeGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { SETTE_LETTERE_ARTICLE_HTML } from '../data/setteLettereArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: SETTE_H1, rest: SETTE_REST } = splitArticleH1(SETTE_LETTERE_ARTICLE_HTML);
const { items: SETTE_FAQ, rest: SETTE_BODY, sectionId: SETTE_FAQ_ID } = splitArticleFaq(SETTE_REST);

export const SetteLetterePage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Apegramma online gratis: gioco di spelling bee in italiano"
        description="Apegramma online gratis: ogni giorno sette lettere, componi parole, trova il pangramma e guadagna punti."
        canonicalPath="/sette-lettere/"
        type="article"
        schemaJson={faqSchema(SETTE_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: SETTE_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Con 7 lettere forma parole italiane di almeno 4 lettere, sempre con la lettera centrale.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <SpellingBeeGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: SETTE_BODY }}
      />

      <FaqAccordion items={SETTE_FAQ} sectionId={SETTE_FAQ_ID} />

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
