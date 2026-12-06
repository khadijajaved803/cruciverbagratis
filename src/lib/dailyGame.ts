// Giochi del giorno (impiccato, anagrammi, quiz di parole): la parola e le
// domande del giorno si scelgono dalla lista DAILY_WORDS con la data come
// seme, così tutti vedono lo stesso gioco nello stesso giorno e domani il
// gioco è diverso. La lista si legge in modo generico (filtri per lunghezza),
// quindi aggiungere parole al dizionario non richiede modifiche qui.

import { DAILY_WORDS, type DailyWord } from '../data/dailyWords';
import { SEVEN_LETTER_SETS, type SevenLetterSet } from '../data/sevenLetterSets';
import { mulberry32 } from './wordSearch';

/** Data locale in formato YYYY-MM-DD. */
export function todayStr(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

/** Semina un numero a 32 bit da una data e da un sale (un gioco diverso usa
 *  un sale diverso, così impiccato e anagrammi non pescano la stessa parola). */
export function dateSeed(date: string, salt: string): number {
  const s = `${salt}:${date}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** La parola del giorno per un gioco: filtrata per lunghezza, scelta con il
 *  seme della data. La stessa data dà sempre la stessa parola. */
export function pickDailyWord(
  date: Date,
  minLen: number,
  maxLen: number,
  salt: string,
): DailyWord {
  const pool = DAILY_WORDS.filter((w) => w.answer.length >= minLen && w.answer.length <= maxLen);
  const list = pool.length > 0 ? pool : DAILY_WORDS;
  const rng = mulberry32(dateSeed(todayStr(date), salt));
  return seededShuffle(list, rng)[0];
}

/** L'insieme di 7 lettere del giorno per Sette lettere: uno dei 366,
 *  ruota con il giorno dell'anno, così tutti vedono lo stesso insieme
 *  nello stesso giorno. */
export function pickDailySevenLetterSet(date: Date): SevenLetterSet {
  const start = new Date(date.getFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start.getTime()) / 86400000);
  const list = SEVEN_LETTER_SETS;
  return list[((doy % list.length) + list.length) % list.length];
}

/** Una parola a caso (per la pratica): non è la parola del giorno. */
export function pickRandomWord(minLen: number, maxLen: number, exclude?: string): DailyWord {
  const pool = DAILY_WORDS.filter(
    (w) => w.answer.length >= minLen && w.answer.length <= maxLen && w.answer !== exclude,
  );
  const list = pool.length > 0 ? pool : DAILY_WORDS;
  return list[Math.floor(Math.random() * list.length)];
}

/** Mescola le lettere di una parola (per gli anagrammi). Se dopo 10 tentativi
 *  le lettere restano uguali alla parola, restituisce la parola stessa. */
export function scrambleWord(word: string, rng: () => number): string {
  for (let attempt = 0; attempt < 10; attempt++) {
    const shuffled = seededShuffle(word.split(''), rng).join('');
    if (shuffled !== word) return shuffled;
  }
  return word;
}

export interface QuizQuestion {
  clue: string;
  answer: string;
  options: string[];
}

/** Il quiz del giorno: 5 domande, ognuna con la definizione e 4 risposte
 *  possibili (la parola giusta e 3 parole della stessa lunghezza). */
export function pickDailyQuiz(date: Date): QuizQuestion[] {
  const rng = mulberry32(dateSeed(todayStr(date), 'quiz'));
  const questions = seededShuffle(DAILY_WORDS, rng).slice(0, 5);
  return questions.map((q) => {
    const sameLen = DAILY_WORDS.filter(
      (w) => w.answer.length === q.answer.length && w.answer !== q.answer,
    );
    let distractors = seededShuffle(sameLen, rng).slice(0, 3);
    if (distractors.length < 3) {
      // Se la lista cambia e una lunghezza resta corta, si prendono parole
      // di lunghezza vicina, poi qualunque altra parola.
      const near = DAILY_WORDS.filter(
        (w) =>
          Math.abs(w.answer.length - q.answer.length) === 1 &&
          w.answer !== q.answer &&
          !distractors.some((d) => d.answer === w.answer),
      );
      distractors = [...distractors, ...seededShuffle(near, rng)].slice(0, 3);
    }
    if (distractors.length < 3) {
      const rest = DAILY_WORDS.filter(
        (w) => w.answer !== q.answer && !distractors.some((d) => d.answer === w.answer),
      );
      distractors = [...distractors, ...seededShuffle(rest, rng)].slice(0, 3);
    }
    const options = seededShuffle(
      [q.answer, ...distractors.map((d) => d.answer)],
      rng,
    );
    return { clue: q.clue, answer: q.answer, options };
  });
}

/**
 * Serie di giorni con almeno un gioco completato (la stessa chiave 'cg-streak'
 * del cruciverba: giocare a un gioco qualsiasi continua la serie). Restituisce
 * la serie aggiornata.
 */
export function touchStreak(date: string): number {
  try {
    const raw = localStorage.getItem('cg-streak');
    const s = raw ? (JSON.parse(raw) as { count: number; last: string }) : null;
    let count = 1;
    if (s) {
      if (s.last === date) {
        count = s.count;
      } else {
        const d = new Date(`${date}T12:00:00`);
        d.setDate(d.getDate() - 1);
        const yesterday = todayStr(d);
        if (s.last === yesterday) count = s.count + 1;
      }
    }
    localStorage.setItem('cg-streak', JSON.stringify({ count, last: date }));
    return count;
  } catch {
    return 1;
  }
}
