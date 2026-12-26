import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Gift, Printer, Star, Trophy, UserX } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ClientDate } from '../components/ClientDate';
import { HOME_ARTICLE_HTML } from '../data/homeArticle';
import { splitArticleH1 } from '../lib/articleH1';
import { splitArticleFaq, faqSchema } from '../lib/articleFaq';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroCrossword } from '../components/HeroCrossword';
import { LEVELS, addDays, puzzleFor, storeLevel, storedLevel, type Level } from '../lib/dailyPuzzle';
import { CrosswordGame } from '../components/CrosswordGame';
import { PrintableSheet } from '../components/PrintableSheet';
import { DailyArchive, pastArchiveDays } from '../components/DailyArchive';
import { GameCardVisual, type GameVisualKind } from '../components/GameCardVisual';
import { getPoints, POINTS_EVENT, type GameId } from '../lib/points';
import { todayStr } from '../lib/dailyGame';

const { h1: HOME_H1, rest: HOME_REST } = splitArticleH1(HOME_ARTICLE_HTML);
const { items: HOME_FAQ, rest: HOME_BODY, sectionId: HOME_FAQ_ID } = splitArticleFaq(HOME_REST);
// The hero headline IS the article H1: same text, single source.
const HOME_H1_TEXT = HOME_H1.replace(/<[^>]+>/g, '');

interface HomePageProps {
  onNavigate: (path: string) => void;
}

// Gli 11 giochi del sito: ognuno ha il suo gradiente a due toni e la sua
// piccola animazione. Il gradiente è in due toni dello stesso colore.
const GAMES: {
  id: GameId;
  name: string;
  desc: string;
  path: string;
  gradient: string;
  kind: GameVisualKind;
}[] = [
  {
    id: 'cruciverba',
    name: 'Cruciverba',
    desc: 'Il cruciverba del giorno, facile, medio e difficile.',
    path: '/',
    gradient: 'linear-gradient(135deg, #B3272D, #8E1F24)',
    kind: 'crossword',
  },
  {
    id: 'crucipuzzle',
    name: 'Crucipuzzle',
    desc: 'Trova le parole nascoste nella griglia, ogni giorno un nuovo schema.',
    path: '/crucipuzzle/',
    gradient: 'linear-gradient(135deg, #0F766E, #0B5E57)',
    kind: 'wordsearch',
  },
  {
    id: 'impiccato',
    name: 'Impiccato',
    desc: 'Indovina la parola del giorno con l\'indizio, prima di finire gli errori.',
    path: '/impiccato/',
    gradient: 'linear-gradient(135deg, #6D28D9, #5B21B6)',
    kind: 'hangman',
  },
  {
    id: 'anagrammi',
    name: 'Anagrammi',
    desc: 'Risolvi l\'anagramma del giorno e usa il risolutore di anagrammi.',
    path: '/anagrammi/',
    gradient: 'linear-gradient(135deg, #B45309, #92400E)',
    kind: 'anagram',
  },
  {
    id: 'quiz',
    name: 'Quiz di parole',
    desc: 'Cinque domande al giorno: indovina la parola dall\'indizio.',
    path: '/quiz-di-parole/',
    gradient: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
    kind: 'quiz',
  },
  {
    id: 'parola-del-giorno',
    name: 'Parola del giorno',
    desc: 'Indovina la parola italiana di 5 lettere in 6 tentativi.',
    path: '/parola-del-giorno/',
    gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
    kind: 'wordle',
  },
  {
    id: 'sette-lettere',
    name: 'Sette lettere',
    desc: 'Con 7 lettere forma parole italiane, sempre con la lettera centrale.',
    path: '/sette-lettere/',
    gradient: 'linear-gradient(135deg, #DB2777, #BE185D)',
    kind: 'spelling',
  },
  {
    id: 'cruciverba-crittografato',
    name: 'Cruciverba crittografato',
    desc: 'Decifra lo schema del giorno: ogni numero è una lettera.',
    path: '/cruciverba-crittografato/',
    gradient: 'linear-gradient(135deg, #78350F, #451A03)',
    kind: 'cryptogram',
  },
  {
    id: 'catena-di-parole',
    name: 'Catena di parole',
    desc: 'Chiudi la catena di 8 parole: la prima e l\'ultima sono date, le 6 in mezzo tocca a te.',
    path: '/catena-di-parole/',
    gradient: 'linear-gradient(135deg, #0891B2, #0E7490)',
    kind: 'chain',
  },
  {
    id: 'cinque-indizi',
    name: 'Cinque indizi',
    desc: 'Cinque coppie di parole e una parola nascosta da indovinare in 3 tentativi.',
    path: '/cinque-indizi/',
    gradient: 'linear-gradient(135deg, #EA580C, #C2410C)',
    kind: 'clues',
  },
  {
    id: 'quattro-gruppi',
    name: 'Quattro gruppi',
    desc: 'Sedici parole, quattro gruppi da quattro: trova il legame di ogni gruppo.',
    path: '/quattro-gruppi/',
    gradient: 'linear-gradient(135deg, #65A30D, #4D7C0F)',
    kind: 'groups',
  },
];

const TRUST_ITEMS = [
  { icon: Gift, title: 'Gratis', text: 'Tutti i giochi gratis, per sempre.' },
  { icon: UserX, title: 'Senza account', text: 'Nessuna registrazione, si gioca subito.' },
  { icon: Printer, title: 'Stampabile e PDF', text: 'Stampa il gioco o scaricalo in PDF.' },
  { icon: CalendarDays, title: 'Nuovo ogni giorno', text: 'Un nuovo gioco ogni mattina.' },
];

/** I punti del giocatore, salvati in questo browser: punti di oggi, punti
 *  totali e miglior punteggio di ogni gioco. È la classifica locale: solo i
 *  tuoi risultati, senza account. La classifica di tutti i giocatori è
 *  nella pagina /classifica/. */
const PointsSection: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [points, setPoints] = useState(() => getPoints());

  useEffect(() => {
    const refresh = () => setPoints(getPoints());
    window.addEventListener(POINTS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(POINTS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const today = todayStr();
  const todayPoints = points.today.date === today ? points.today.points : 0;

  return (
    <section className="mt-10" aria-label="I tuoi punti" id="punti">
      <h2 className="font-display text-2xl font-semibold text-ink">I tuoi punti</h2>
      <p className="mt-1 text-sm text-ink-2">
        I punti si guadagnano completando i giochi del giorno, una sola volta al giorno per
        gioco. Restano in questo browser, senza account.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-ink/15 bg-surface p-4 shadow-sm">
          <p className="flex items-center gap-1.5 text-sm text-ink-2">
            <Star size={16} className="text-accent" fill="currentColor" aria-hidden="true" />
            Punti totali
          </p>
          <p className="tnum mt-1 font-display text-3xl font-semibold text-ink">
            {points.total.toLocaleString('it-IT')}
          </p>
        </div>
        <div className="rounded-xl border border-ink/15 bg-surface p-4 shadow-sm">
          <p className="text-sm text-ink-2">Punti di oggi</p>
          <p className="tnum mt-1 font-display text-3xl font-semibold text-ink">
            {todayPoints.toLocaleString('it-IT')}
          </p>
        </div>
      </div>
      {points.total === 0 ? (
        <p className="mt-3 text-sm text-ink-2">
          Non hai ancora punti. Gioca al cruciverba del giorno per guadagnare i primi punti.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-ink/10 rounded-xl border border-ink/15 bg-surface px-4 shadow-sm">
          {GAMES.map((g) => {
            const best = points.byGame[g.id]?.best;
            return (
              <li key={g.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <span className="text-ink">{g.name}</span>
                <span className="tnum text-ink-2">
                  {best !== undefined ? `miglior punteggio: ${best.toLocaleString('it-IT')}` : 'non ancora giocato'}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <button
        type="button"
        onClick={() => onNavigate('/classifica/')}
        className="mt-3 text-sm font-medium text-accent hover:underline"
      >
        Vedi la classifica di tutti
      </button>
    </section>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const today = useMemo(() => new Date(), []);
  const [level, setLevel] = useState<Level>(() => storedLevel() ?? 'medio');
  const [offset, setOffset] = useState(0);
  const puzzleDate = useMemo(() => addDays(today, offset), [today, offset]);
  const puzzle = useMemo(() => puzzleFor(level, puzzleDate), [level, puzzleDate]);
  const archiveDays = useMemo(() => pastArchiveDays(today), [today]);
  const selectArchiveDay = (d: Date) => {
    const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    setOffset(Math.round((startOfDay(d).getTime() - startOfDay(today).getTime()) / 86400000));
  };
  const scrollToGame = () => {
    document.getElementById('gioco')?.scrollIntoView({ behavior: 'smooth' });
  };
  const dateLabel = today.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const playLevel = (l: Level) => {
    storeLevel(l);
    setLevel(l);
    setOffset(0);
    scrollToGame();
  };

  const scrollToHowTo = () => {
    document.getElementById('come-si-gioca')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6 lg:px-8">
      <SEOHead
        title="Cruciverba online gratis: parole crociate del giorno facili per adulti"
        description="Cruciverba online gratis: il cruciverba del giorno e 11 giochi di parole, senza app e senza registrazione."
        canonicalPath="/"
        type="article"
      schemaJson={faqSchema(HOME_FAQ)}
      />

      <section aria-label="Cruciverba del giorno" className="pb-2 pt-4 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="max-w-[720px] font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
              {HOME_H1_TEXT}
            </h1>
            <p className="mt-3 text-sm font-medium text-ink-2">
              <ClientDate
                label={`Cruciverba del giorno — ${dateLabel}`}
                fallback="Cruciverba del giorno"
              />
            </p>
            <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-ink-2">
              Il cruciverba del giorno ti aspetta. Ogni mattina un nuovo schema in italiano,
              facile, medio e difficile. Gratis, senza app e senza registrazione, sul computer e
              sul telefono.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToGame}
                className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-medium text-white hover:bg-accent-dark"
              >
                Gioca ora <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={scrollToHowTo}
                className="rounded-lg border border-ink/15 bg-surface px-5 py-3 text-base text-ink hover:bg-raised"
              >
                Come si gioca
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/classifica/')}
                className="flex items-center gap-2 rounded-lg border border-ink/15 bg-surface px-5 py-3 text-base text-ink hover:bg-raised"
              >
                <Trophy size={18} /> Classifica
              </button>
            </div>
          </div>
          <HeroCrossword onPlay={scrollToGame} />
        </div>
      </section>


      <section id="gioco" aria-label="Gioca al cruciverba del giorno" className="no-print mt-8 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold text-ink">Gioca al cruciverba del giorno</h2>
        <p className="mt-1 text-sm font-medium text-ink-2">
          <ClientDate label={puzzleDate.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} />
          {offset < 0 && (
            <span className="font-medium text-accent"> · Partita dell'archivio: non assegna punti.</span>
          )}
          {offset > 0 && (
            <span className="font-medium text-accent"> · Anteprima di domani: non assegna punti, e quello che fai qui non compare nel gioco di domani.</span>
          )}
        </p>
        <p className="tnum mt-2 text-[13px] text-ink-2">
          {`Difficoltà: ${level} · ${puzzle.size} × ${puzzle.size} · ${puzzle.words.length} definizioni`}
        </p>
        <div className="mt-4 inline-flex rounded-lg border border-ink/15 bg-surface p-1" role="group" aria-label="Livello">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => { setLevel(l.id); storeLevel(l.id); }}
              aria-pressed={level === l.id}
              className={`rounded-md px-4 py-1.5 text-sm ${
                level === l.id ? 'bg-ink font-medium text-paper' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="mt-4">
          <CrosswordGame
            puzzle={puzzle}
            dateLabel={puzzleDate.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            puzzleDate={puzzleDate}
            onPlayTomorrow={() => setOffset(offset === 0 ? 1 : 0)}
            nextLabel={offset === 0 ? undefined : 'Torna al gioco di oggi'}
            trackStreak={offset === 0}
            isArchive={offset < 0}
            isPreview={offset > 0}
            level={level}
            threeColumn
          />
        </div>
        <div className="print-only">
          <PrintableSheet
            puzzle={puzzle}
            title={`Cruciverba del giorno — ${puzzleDate.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — ${LEVELS.find((l) => l.id === level)?.label ?? level}`}
          />
        </div>
        <DailyArchive
          days={archiveDays}
          selectedDate={offset === 0 ? null : puzzleDate}
          onSelect={selectArchiveDay}
          onToday={() => setOffset(0)}
        />
      </section>

      <section aria-label="Scegli il livello" className="mt-8">
        <h2 className="font-display text-2xl font-semibold text-ink">Scegli il livello di oggi</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => {
            const p = puzzleFor(l.id, today);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => playLevel(l.id)}
                className="group rounded-xl border border-ink/15 bg-surface p-5 text-left shadow-sm transition hover:border-ink/30 hover:bg-raised"
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-ink">{l.label}</span>
                  <ArrowRight
                    size={18}
                    className="text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </span>
                <span className="tnum mt-1 block text-sm text-ink-2">
                  {`${p.size} × ${p.size} · ${p.words.length} definizioni`}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-2">
                  {l.id === 'facile'
                    ? 'Parole corte e definizioni semplici, per cominciare.'
                    : l.id === 'medio'
                      ? 'Lo schema del giorno, per chi gioca ogni giorno.'
                      : 'Griglia grande e tante parole, per i più bravi.'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-10" aria-label="Perché giocare qui">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-ink/15 bg-surface p-4 shadow-sm"
            >
              <item.icon size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-2">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="no-print mt-10" aria-label="Tutti i giochi">
        <h2 className="font-display text-2xl font-semibold text-ink">Tutti i giochi</h2>
        <p className="mt-1 text-sm text-ink-2">
          Undici giochi di parole, un nuovo gioco ogni giorno. Tutti gratis, senza account.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => (game.id === 'cruciverba' ? scrollToGame() : onNavigate(game.path))}
              className="group overflow-hidden rounded-xl border border-ink/15 bg-surface text-left shadow-sm transition hover:border-ink/30 hover:shadow-md"
            >
              <span
                className="flex h-40 items-center justify-center"
                style={{ backgroundImage: game.gradient }}
              >
                <GameCardVisual kind={game.kind} />
              </span>
              <span className="block p-4">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-ink">{game.name}</span>
                  <span className="flex items-center gap-1 text-sm font-medium text-accent">
                    Gioca ora{' '}
                    <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-2">{game.desc}</span>
                <span className="mt-2 block text-xs text-ink-3">Gratis, senza account</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <PointsSection onNavigate={onNavigate} />

      <div
        className="article-content mt-12"
        dangerouslySetInnerHTML={{ __html: HOME_BODY }}
      />

      <FaqAccordion items={HOME_FAQ} sectionId={HOME_FAQ_ID} />
    </div>
  );
};
