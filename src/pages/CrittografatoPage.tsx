import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { CryptogramGame } from '../components/CryptogramGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { CRUCIVERBA_CRITTOGRAFATO_ARTICLE_HTML } from '../data/crittografatoArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: CRITTO_H1, rest: CRITTO_REST } = splitArticleH1(CRUCIVERBA_CRITTOGRAFATO_ARTICLE_HTML);
const { items: CRITTO_FAQ, rest: CRITTO_BODY, sectionId: CRITTO_FAQ_ID } = splitArticleFaq(CRITTO_REST);

export const CrittografatoPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Parole crociate crittografate: il cruciverba crittografato gratis"
        description="Parole crociate crittografate gratis: il cruciverba crittografato nuovo ogni giorno, senza definizioni e punti."
        canonicalPath="/cruciverba-crittografato/"
        type="article"
        schemaJson={faqSchema(CRITTO_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: CRITTO_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Decifra lo schema del giorno: ogni numero è una lettera, 3 lettere sono già rivelate.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <CryptogramGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: CRITTO_BODY }}
      />

      <FaqAccordion items={CRITTO_FAQ} sectionId={CRITTO_FAQ_ID} />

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
