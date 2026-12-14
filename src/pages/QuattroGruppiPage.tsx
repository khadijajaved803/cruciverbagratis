import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { QuattroGruppiGame } from '../components/QuattroGruppiGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { QUATTRO_GRUPPI_ARTICLE_HTML } from '../data/quattroGruppiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: GRUPPI_H1, rest: GRUPPI_REST } = splitArticleH1(QUATTRO_GRUPPI_ARTICLE_HTML);
const { items: GRUPPI_FAQ, rest: GRUPPI_BODY, sectionId: GRUPPI_FAQ_ID } = splitArticleFaq(GRUPPI_REST);

export const QuattroGruppiPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Gruppi di parole: gioco gratis con 16 parole e 4 gruppi da trovare"
        description="Gruppi di parole: il gioco quotidiano gratis con 16 parole e 4 gruppi da trovare. Regole, colori, errori e punti."
        canonicalPath="/quattro-gruppi/"
        type="article"
        schemaJson={faqSchema(GRUPPI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: GRUPPI_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Sedici parole, quattro gruppi da quattro: trova il legame di ogni gruppo. Gratis, senza
        registrazione.
      </p>

      <div className="mt-6">
        <QuattroGruppiGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: GRUPPI_BODY }}
      />

      <FaqAccordion items={GRUPPI_FAQ} sectionId={GRUPPI_FAQ_ID} />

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
