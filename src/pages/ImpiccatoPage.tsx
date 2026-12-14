import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { HangmanGame } from '../components/HangmanGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { IMPICCATO_ARTICLE_HTML } from '../data/impiccatoArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: IMPICCATO_H1, rest: IMPICCATO_REST } = splitArticleH1(IMPICCATO_ARTICLE_HTML);
const { items: IMPICCATO_FAQ, rest: IMPICCATO_BODY, sectionId: IMPICCATO_FAQ_ID } =
  splitArticleFaq(IMPICCATO_REST);

export const ImpiccatoPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Impiccato online gratis: gioco di parole in italiano, con indizi"
        description="Impiccato online gratis: indovina la parola nascosta con indizi, sei errori, punti e parola nuova ogni giorno."
        canonicalPath="/impiccato/"
        type="article"
        schemaJson={faqSchema(IMPICCATO_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: IMPICCATO_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Indovina la parola del giorno con l'indizio, prima di finire gli errori. Gratis, senza
        registrazione.
      </p>

      <div className="mt-6">
        <HangmanGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: IMPICCATO_BODY }}
      />

      <FaqAccordion items={IMPICCATO_FAQ} sectionId={IMPICCATO_FAQ_ID} />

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
