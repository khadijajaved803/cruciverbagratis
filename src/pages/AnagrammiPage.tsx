import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { AnagramGame } from '../components/AnagramGame';
import { AnagramSolver } from '../components/AnagramSolver';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { ANAGRAMMI_ARTICLE_HTML } from '../data/anagrammiArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: ANAGRAMMI_H1, rest: ANAGRAMMI_REST } = splitArticleH1(ANAGRAMMI_ARTICLE_HTML);
const { items: ANAGRAMMI_FAQ, rest: ANAGRAMMI_BODY, sectionId: ANAGRAMMI_FAQ_ID } =
  splitArticleFaq(ANAGRAMMI_REST);

export const AnagrammiPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Anagrammi online gratis: gioca con gli anagrammi in italiano"
        description="Anagrammi online gratis: gioca con gli anagrammi in italiano e trova parole con lettere, senza registrazione."
        canonicalPath="/anagrammi/"
        type="article"
        schemaJson={faqSchema(ANAGRAMMI_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: ANAGRAMMI_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Risolvi l'anagramma del giorno con l'indizio, oppure usa il risolutore con le tue lettere.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <AnagramGame key={dateKey} date={gameDate} />
      </div>

      <div className="mx-auto mt-10 max-w-[720px]">
        <AnagramSolver />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: ANAGRAMMI_BODY }}
      />

      <FaqAccordion items={ANAGRAMMI_FAQ} sectionId={ANAGRAMMI_FAQ_ID} />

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
