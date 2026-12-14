import React, { useMemo, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { WordQuizGame } from '../components/WordQuizGame';
import { DailyArchive, formatItalianDate, pastArchiveDays } from '../components/DailyArchive';
import { todayStr } from '../lib/dailyGame';
import { QUIZ_DI_PAROLE_ARTICLE_HTML } from '../data/quizDiParoleArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';

interface PageProps {
  onNavigate: (path: string) => void;
}

const { h1: QUIZ_H1, rest: QUIZ_REST } = splitArticleH1(QUIZ_DI_PAROLE_ARTICLE_HTML);
const { items: QUIZ_FAQ, rest: QUIZ_BODY, sectionId: QUIZ_FAQ_ID } = splitArticleFaq(QUIZ_REST);

export const QuizPage: React.FC<PageProps> = ({ onNavigate }) => {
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
        title="Quiz di parole: indovina la parola del giorno, puzzle e giochi"
        description="Quiz di parole: ogni giorno 5 domande, indovina la parola dal significato, guadagna punti e continua la serie."
        canonicalPath="/quiz-di-parole/"
        type="article"
        schemaJson={faqSchema(QUIZ_FAQ)}
      />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: QUIZ_H1 }} />
      <p className="tnum mt-1 text-sm font-medium tracking-wide text-accent">
        <ClientDate label={dateLabel} />
        {!isToday ? ' · partita dell\'archivio' : ''}
      </p>
      <p className="leading-relaxed text-ink-2">
        Cinque domande al giorno: leggi l'indizio e indovina la parola tra quattro risposte.
        Gratis, senza registrazione.
      </p>

      <div className="mt-6">
        <WordQuizGame key={dateKey} date={gameDate} />
      </div>

      <DailyArchive
        days={archiveDays}
        selectedDate={isToday ? null : gameDate}
        onSelect={setGameDate}
        onToday={() => setGameDate(today)}
      />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: QUIZ_BODY }}
      />

      <FaqAccordion items={QUIZ_FAQ} sectionId={QUIZ_FAQ_ID} />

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
