import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { CinqueIndiziGame } from '../components/CinqueIndiziGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { CINQUE_INDIZI_ARTICLE_HTML } from '../data/cinqueIndiziArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: INDIZI_H1, rest: INDIZI_REST } = splitArticleH1(CINQUE_INDIZI_ARTICLE_HTML);
const { items: INDIZI_FAQ, rest: INDIZI_BODY, sectionId: INDIZI_FAQ_ID } = splitArticleFaq(INDIZI_REST);

export const CinqueIndiziPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Ghigliottina gioco: gioca alla ghigliottina della puntata di oggi"
        description="Ghigliottina gioco ogni giorno: cinque indizi, tre tentativi, una parola nascosta da trovare e punti, gratis."
        canonicalPath="/cinque-indizi/"
        type="article"
        schemaJson={faqSchema(INDIZI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: INDIZI_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Cinque indizi, una parola nascosta: scegli la parola giusta in ogni coppia, poi indovina
        la parola. Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <CinqueIndiziGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: INDIZI_BODY }}
      />

      <FaqAccordion items={INDIZI_FAQ} sectionId={INDIZI_FAQ_ID} />

      <p className="mt-12 leading-relaxed text-ink-2">
        Ti piace indovinare una parola al giorno? Gioca alla{' '}
        <button type="button" onClick={() => onNavigate('/parola-del-giorno/')} className="text-accent underline">
          parola del giorno
        </button>
        .
      </p>
    </div>
  );
};
