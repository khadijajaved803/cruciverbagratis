import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { CatenaGame } from '../components/CatenaGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { CATENA_DI_PAROLE_ARTICLE_HTML } from '../data/catenaDiParoleArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CATENA_H1, rest: CATENA_REST } = splitArticleH1(CATENA_DI_PAROLE_ARTICLE_HTML);
const { items: CATENA_FAQ, rest: CATENA_BODY, sectionId: CATENA_FAQ_ID } = splitArticleFaq(CATENA_REST);

export const CatenaDiParolePage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Catena di parole: parola finale di oggi, giochi e catene di parole"
        description="Catena di parole: il gioco gratis con 8 parole al giorno, modi di dire, punti, strategie e parola finale di oggi."
        canonicalPath="/catena-di-parole/"
        type="article"
        schemaJson={faqSchema(CATENA_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: CATENA_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Chiudi la catena di 8 parole: la prima e l'ultima sono date, le 6 in mezzo tocca a te.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <CatenaGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: CATENA_BODY }}
      />

      <FaqAccordion items={CATENA_FAQ} sectionId={CATENA_FAQ_ID} />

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
