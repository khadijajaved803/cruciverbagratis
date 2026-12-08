import React, { useMemo, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { pickDailyQuiz, todayStr, touchStreak } from '../lib/dailyGame';
import { addPoints } from '../lib/points';
import { PublishScore } from './PublishScore';
import { playSuccess, playTick } from '../lib/sound';

/**
 * Quiz di parole del giorno: 5 domande, una definizione e 4 risposte
 * possibili. Si risponde una domanda alla volta, con la risposta giusta
 * mostrata subito. 20 punti per ogni risposta giusta, più 20 di bonus con
 * 5 risposte giuste su 5, solo la prima volta che il quiz del giorno viene
 * completato. Le partite dell'archivio (un giorno passato) non assegnano
 * punti e non toccano la serie.
 */
export const WordQuizGame: React.FC<{ date?: Date }> = ({ date }) => {
  const gameDate = useMemo(() => date ?? new Date(), [date]);
  const todayKey = useMemo(() => todayStr(new Date()), []);
  const dateKey = todayStr(gameDate);
  const isToday = dateKey === todayKey;
  const questions = useMemo(() => pickDailyQuiz(gameDate), [gameDate]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [streak, setStreak] = useState<number | null>(null);

  const q = questions[index];
  const answered = selected !== null;

  const select = (option: string) => {
    if (answered || finished) return;
    playTick();
    setSelected(option);
    setResults((prev) => [...prev, option === q.answer]);
  };

  const next = () => {
    if (!answered) return;
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      finish();
    }
  };

  const finish = () => {
    const correct = results.filter(Boolean).length;
    const points = 20 * correct + (correct === questions.length ? 20 : 0);
    // Punti e serie solo per il quiz di oggi; le partite dell'archivio
    // non assegnano punti e non toccano la serie.
    if (isToday) {
      const earned = addPoints('quiz', points, dateKey);
      setPointsEarned(earned);
      // La serie avanza solo se il giocatore ha risposto giusto ad almeno
      // una domanda: un quiz fallito (0 su 5) non è una vittoria.
      setStreak(correct > 0 ? touchStreak(dateKey) : null);
    } else {
      setPointsEarned(null);
      setStreak(null);
    }
    setScore(correct);
    setFinished(true);
    playSuccess();
  };

  const replay = () => {
    setIndex(0);
    setSelected(null);
    setResults([]);
    setFinished(false);
    setScore(0);
    setPointsEarned(null);
    setStreak(null);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-[440px]">
        <div className="rounded-xl border border-ink/15 bg-surface p-4">
          <p className="font-display text-lg font-semibold text-ink">Quiz completato!</p>
          <p className="mt-1 text-sm text-ink-2">
            Hai risposto giusto a <span className="tnum font-medium text-ink">{score} su {questions.length}</span>.
          </p>
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Hai guadagnato <span className="tnum font-medium text-accent">{pointsEarned} punti</span>
              {streak !== null && streak > 0 && (
                <>
                  {' '}· serie di <span className="tnum text-accent">{streak} {streak === 1 ? 'giorno' : 'giorni'}</span>
                </>
              )}
              .
            </p>
          )}
          {isToday && pointsEarned === 0 && (
            <p className="mt-1 text-sm text-ink-2">
              Punti già assegnati oggi per il quiz. Domani un nuovo quiz, con nuovi punti.
            </p>
          )}
          {isToday && pointsEarned !== null && pointsEarned > 0 && (
            <PublishScore
              gameId="quiz"
              points={pointsEarned}
              date={dateKey}
              isToday={isToday}
            />
          )}
          {!isToday && (
            <p className="mt-1 text-sm text-ink-2">
              Questa è una partita dell'archivio: non assegna punti.
            </p>
          )}
          <ul className="mt-3 space-y-2">
            {questions.map((item, i) => (
              <li key={item.answer} className="flex items-start gap-2 text-sm">
                {results[i] ? (
                  <Check size={16} className="mt-0.5 shrink-0 text-correct" />
                ) : (
                  <X size={16} className="mt-0.5 shrink-0 text-accent" />
                )}
                <span className="text-ink-2">
                  {item.clue} — <strong className="tnum text-ink">{item.answer}</strong>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={replay}
            className="mt-4 flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            <RotateCcw size={16} /> Rigioca il quiz
          </button>
          <p className="mt-2 text-xs leading-relaxed text-ink-3">
            {isToday
              ? 'Rigiochi lo stesso quiz di oggi: i punti si guadagnano solo la prima volta.'
              : 'Rigiochi lo stesso quiz: le partite dell\'archivio non assegnano punti.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[440px]">
      <p className="tnum text-[13px] font-medium tracking-wide text-accent">
        {`Domanda ${index + 1} di ${questions.length}`}
      </p>
      <div className="mt-2 flex gap-1" aria-label="Avanzamento">
        {questions.map((item, i) => (
          <span
            key={item.answer}
            className={`h-1.5 flex-1 rounded-full ${
              i < index || (i === index && answered)
                ? results[i]
                  ? 'bg-correct'
                  : 'bg-accent'
                : i === index
                  ? 'bg-ink/40'
                  : 'bg-ink/15'
            }`}
          />
        ))}
      </div>

      <p className="mt-4 text-[19px] font-medium leading-snug text-ink">{q.clue}</p>
      <p className="tnum mt-1 text-sm text-ink-2">{`La risposta ha ${q.answer.length} lettere.`}</p>

      <div className="mt-4 space-y-2" role="group" aria-label="Risposte possibili">
        {q.options.map((option) => {
          const isCorrect = option === q.answer;
          const isSelected = option === selected;
          return (
            <button
              key={option}
              type="button"
              onClick={() => select(option)}
              disabled={answered}
              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-base font-medium ${
                answered
                  ? isCorrect
                    ? 'border-correct/50 bg-correct/10 text-ink'
                    : isSelected
                      ? 'border-accent/50 bg-accent/10 text-ink'
                      : 'border-ink/10 bg-surface text-ink-3 opacity-60'
                  : 'border-ink/20 bg-surface text-ink hover:bg-raised'
              }`}
            >
              <span className="tnum">{option}</span>
              {answered && isCorrect && <Check size={18} className="shrink-0 text-correct" />}
              {answered && isSelected && !isCorrect && (
                <X size={18} className="shrink-0 text-accent" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-ink-2" role="status">
            {selected === q.answer
              ? 'Giusto!'
              : `Sbagliato: la risposta giusta era ${q.answer}.`}
          </p>
          <button
            type="button"
            onClick={next}
            className="mt-3 w-full rounded-lg bg-accent px-4 py-3 text-sm font-medium text-white hover:bg-accent-dark"
          >
            {index < questions.length - 1 ? 'Prossima domanda' : 'Vedi il risultato'}
          </button>
        </div>
      )}
    </div>
  );
};
