import React, { useEffect, useState } from 'react';
import { Medal, Trophy, Users } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import {
  fetchLeaderboard,
  GAME_IDS,
  GAME_NAMES,
  getNickname,
  saveNickname,
  syncLocalBests,
  type LeaderboardEntry,
} from '../lib/leaderboard';
import { getPoints, type GameId } from '../lib/points';

// La classifica mostra solo i primi 10 posti. Chi è sotto il decimo posto
// vede comunque la propria posizione in fondo alla sezione, ma solo lui:
// dipende dal soprannome salvato nel suo browser.
const TOP_N = 10;

interface ClassificaPageProps {
  onNavigate: (path: string) => void;
}

// La classifica pubblica: i punteggi di tutti i giocatori, con un
// soprannome e senza account. I dati arrivano dal Worker; finché il
// Worker non è pubblicato, la pagina mostra il messaggio di classifica
// non disponibile e resta comunque leggibile. Il disegno prende spunto
// dalla classifica di Cruciverba Lab (podio dei primi tre, righe con
// numero di posizione e punti ben visibili), ma è nostro: carta, inchiostro
// e rosso, senza copie di testi o marchi altrui.

function RankMedal({ rank }: { rank: number }) {
  if (rank === 1) {
    return <Trophy size={16} className="shrink-0 text-accent" aria-hidden="true" />;
  }
  if (rank === 2 || rank === 3) {
    return <Medal size={16} className="shrink-0 text-ink-2" aria-hidden="true" />;
  }
  return null;
}

function EntryRow({
  entry,
  rank,
  highlight,
}: {
  entry: LeaderboardEntry;
  rank: number;
  highlight?: boolean;
}) {
  const played = (Object.keys(entry.games) as GameId[])
    .filter((g) => entry.games[g] !== undefined)
    .map((g) => `${GAME_NAMES[g]} ${entry.games[g]}`);
  return (
    <li
      className={`flex items-baseline justify-between gap-3 px-3 py-2.5 text-sm ${
        highlight ? 'rounded-lg bg-highlight' : ''
      }`}
    >
      <span className="flex min-w-0 items-baseline gap-2.5">
        <span className="tnum w-6 shrink-0 text-right font-medium text-ink-3">{rank}.</span>
        <RankMedal rank={rank} />
        <span className="min-w-0">
          <span className="block truncate font-medium text-ink">{entry.nickname}</span>
          {played.length > 0 && (
            <span className="tnum block text-xs text-ink-3">{played.join(' · ')}</span>
          )}
        </span>
      </span>
      <span className="tnum shrink-0 font-medium text-ink">{entry.points.toLocaleString('it-IT')}</span>
    </li>
  );
}

function RankingList({
  entries,
  emptyText,
  startRank = 1,
  highlightTop = false,
}: {
  entries: LeaderboardEntry[];
  emptyText: string;
  startRank?: number;
  highlightTop?: boolean;
}) {
  if (entries.length === 0) {
    return <p className="py-3 text-sm text-ink-2">{emptyText}</p>;
  }
  return (
    <ol className="divide-y divide-ink/10">
      {entries.map((entry, i) => (
        <EntryRow
          key={`${entry.nickname}-${i}`}
          entry={entry}
          rank={startRank + i}
          highlight={highlightTop && startRank + i <= 3}
        />
      ))}
    </ol>
  );
}

// La posizione del giocatore che sta guardando, se è sotto i primi 10:
// la vede solo lui, perché dipende dal soprannome salvato nel suo browser.
function MyPositionRow({
  entries,
  nickname,
}: {
  entries: LeaderboardEntry[];
  nickname: string;
}) {
  if (!nickname) return null;
  const idx = entries.findIndex((e) => e.nickname === nickname);
  if (idx < TOP_N) return null;
  const entry = entries[idx];
  if (!entry) return null;
  return (
    <div className="mt-3 rounded-xl border border-accent/40 bg-highlight px-3 py-2.5">
      <p className="text-sm text-ink">
        La tua posizione: <span className="tnum font-semibold text-accent">#{idx + 1}</span>
        <span className="mx-2 text-ink-3">·</span>
        <span className="font-medium">{entry.nickname}</span>
        <span className="mx-2 text-ink-3">·</span>
        <span className="tnum font-medium">{entry.points.toLocaleString('it-IT')} punti</span>
      </p>
    </div>
  );
}

// Il podio di oggi: i primi tre in tre schede, con il primo al centro e
// più in evidenza. Su telefono le schede sono in fila, primo, secondo e
// terzo; su desktop il primo sta in mezzo.
function Podium({ entries }: { entries: LeaderboardEntry[] }) {
  const top = entries.slice(0, 3);
  if (top.length === 0) return null;
  const ordered = [top[0], top[1], top[2]].filter(
    (e): e is LeaderboardEntry => e !== undefined,
  );
  const card = (entry: LeaderboardEntry, rank: number) => {
    const first = rank === 1;
    return (
      <div
        key={entry.nickname}
        className={`rounded-xl border p-4 text-center ${
          first
            ? 'border-ink bg-ink text-paper sm:order-2'
            : 'border-ink/15 bg-surface sm:order-' + (rank === 2 ? '1' : '3')
        }`}
      >
        <p className="flex items-center justify-center gap-1.5">
          {first ? (
            <Trophy size={20} className="text-accent" aria-hidden="true" />
          ) : (
            <Medal size={20} className="text-ink-2" aria-hidden="true" />
          )}
          <span
            className={`font-display text-lg font-semibold ${
              first ? 'text-paper' : 'text-ink'
            }`}
          >
            {rank}º
          </span>
        </p>
        <p
          className={`mt-2 truncate font-display text-xl font-semibold ${
            first ? 'text-paper' : 'text-ink'
          }`}
        >
          {entry.nickname}
        </p>
        <p className={`tnum mt-1 font-display text-3xl font-semibold ${first ? 'text-paper' : 'text-accent'}`}>
          {entry.points.toLocaleString('it-IT')}
        </p>
        <p className={`mt-0.5 text-xs ${first ? 'text-paper/70' : 'text-ink-3'}`}>punti</p>
      </div>
    );
  };
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-3">
      {ordered.map((entry, i) => card(entry, i + 1))}
    </div>
  );
}

// I punti del giocatore che sta guardando, per un gioco: oggi e di
// sempre. Li cerca nella classifica pubblica con il suo soprannome; se
// non è ancora in classifica, per "sempre" usa il miglior punteggio
// salvato sul suo dispositivo, così vede comunque i suoi progressi.
function MyGamePoints({
  game,
  nickname,
  todayBoard,
  allBoard,
}: {
  game: GameId;
  nickname: string;
  todayBoard: LeaderboardEntry[] | undefined;
  allBoard: LeaderboardEntry[] | undefined;
}) {
  const todayEntry = nickname
    ? todayBoard?.find((e) => e.nickname === nickname)
    : undefined;
  const allEntry = nickname ? allBoard?.find((e) => e.nickname === nickname) : undefined;
  const localBest = getPoints().byGame[game]?.best ?? 0;
  const todayPoints = todayEntry ? todayEntry.points : null;
  const allPoints = allEntry ? allEntry.points : localBest > 0 ? localBest : null;
  return (
    <div className="px-3 pb-1 pt-2">
      <p className="flex items-baseline justify-between gap-2 text-sm">
        <span className="text-ink-2">Oggi</span>
        <span className="tnum font-medium text-ink">
          {todayPoints === null ? '—' : `${todayPoints.toLocaleString('it-IT')} punti`}
        </span>
      </p>
      <p className="mt-1 flex items-baseline justify-between gap-2 text-sm">
        <span className="text-ink-2">Sempre</span>
        <span className="tnum font-medium text-ink">
          {allPoints === null ? '—' : `${allPoints.toLocaleString('it-IT')} punti`}
        </span>
      </p>
      {!nickname && (
        <p className="mt-2 text-xs leading-relaxed text-ink-3">
          Inserisci il tuo soprannome sopra per entrare in classifica.
        </p>
      )}
    </div>
  );
}

export const ClassificaPage: React.FC<ClassificaPageProps> = ({ onNavigate }) => {
  const [today, setToday] = useState<LeaderboardEntry[] | null>(null);
  const [all, setAll] = useState<LeaderboardEntry[] | null>(null);
  const [perGameToday, setPerGameToday] = useState<Partial<Record<GameId, LeaderboardEntry[]>>>({});
  const [perGameAll, setPerGameAll] = useState<Partial<Record<GameId, LeaderboardEntry[]>>>({});
  const [error, setError] = useState(false);
  const [myNickname, setMyNickname] = useState(() => getNickname());
  const [nicknameInput, setNicknameInput] = useState('');
  const [editingNickname, setEditingNickname] = useState(false);
  const [nicknameSaved, setNicknameSaved] = useState(false);
  const [nicknameError, setNicknameError] = useState('');

  useEffect(() => {
    let cancelled = false;
    // Recupera i giochi vinti quando la pubblicazione era ancora manuale.
    void syncLocalBests();
    (async () => {
      const [todayRes, allRes] = await Promise.allSettled([
        fetchLeaderboard('today'),
        fetchLeaderboard('all'),
      ]);
      if (cancelled) return;
      if (todayRes.status === 'fulfilled') setToday(todayRes.value.entries);
      if (allRes.status === 'fulfilled') setAll(allRes.value.entries);
      if (todayRes.status === 'rejected' && allRes.status === 'rejected') {
        setError(true);
        return;
      }
      const gameResults = await Promise.allSettled(
        GAME_IDS.flatMap((g) => [fetchLeaderboard('today', g), fetchLeaderboard('all', g)]),
      );
      if (cancelled) return;
      const todayMap: Partial<Record<GameId, LeaderboardEntry[]>> = {};
      const allMap: Partial<Record<GameId, LeaderboardEntry[]>> = {};
      GAME_IDS.forEach((g, i) => {
        const todayR = gameResults[i * 2];
        const allR = gameResults[i * 2 + 1];
        if (todayR.status === 'fulfilled') todayMap[g] = todayR.value.entries;
        if (allR.status === 'fulfilled') allMap[g] = allR.value.entries;
      });
      setPerGameToday(todayMap);
      setPerGameAll(allMap);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const loading = !error && (today === null || all === null);
  const todayEntries = today ?? [];
  const allEntries = all ?? [];
  const todayTop = todayEntries.slice(0, TOP_N);
  const allTop = allEntries.slice(0, TOP_N);

  // Salva il soprannome e pubblica i migliori punteggi locali di oggi e
  // ieri, così il giocatore entra subito in classifica con i punti che
  // ha già guadagnato.
  const handleSaveNickname = () => {
    const name = nicknameInput.trim();
    if (name.length < 1 || name.length > 20) {
      setNicknameError('Il soprannome deve avere da 1 a 20 caratteri.');
      return;
    }
    if (/[<>\u0000-\u001f]/.test(name)) {
      setNicknameError('Il soprannome non può contenere quei caratteri.');
      return;
    }
    saveNickname(name);
    setMyNickname(name);
    setNicknameError('');
    setNicknameSaved(true);
    setEditingNickname(false);
    setNicknameInput('');
    void syncLocalBests();
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Classifica cruciverba online: i migliori giocatori di oggi"
        description="Classifica cruciverba online: i migliori giocatori di oggi e di sempre, gratis, senza account."
        canonicalPath="/classifica/"
        type="website"
      />
      <h1 className="font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
        Classifica: i migliori giocatori
      </h1>
      <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-ink-2">
        Qui trovi i punteggi di tutti i giocatori, di oggi e di sempre. Per entrare in
        classifica basta un soprannome: nessun account, nessuna email, nessuna password.
        I punti si guadagnano completando i giochi del giorno.
      </p>

      <section
        className="mt-6 rounded-xl border border-ink/15 bg-surface p-4 shadow-sm"
        aria-label="Il tuo soprannome"
      >
        {myNickname && !editingNickname ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink">
              Il tuo soprannome:{' '}
              <span className="font-semibold text-accent">{myNickname}</span>
              <span className="text-ink-2">
                {' '}
                — i tuoi punteggi futuri saranno pubblicati automaticamente.
              </span>
            </p>
            <button
              type="button"
              onClick={() => {
                setNicknameInput(myNickname);
                setEditingNickname(true);
                setNicknameSaved(false);
              }}
              className="rounded-lg border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink transition hover:border-ink/30"
            >
              Cambia
            </button>
          </div>
        ) : (
          <div>
            <p className="text-sm font-medium text-ink">
              {myNickname ? 'Cambia il tuo soprannome' : 'Inserisci il tuo soprannome per entrare in classifica'}
            </p>
            <p className="mt-1 text-sm text-ink-2">
              Se i tuoi punti bastano, entri in classifica. I giochi che vinci dopo
              saranno pubblicati automaticamente con questo soprannome.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={nicknameInput}
                onChange={(e) => setNicknameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveNickname();
                }}
                placeholder="Il tuo soprannome"
                maxLength={20}
                aria-label="Il tuo soprannome"
                className="min-w-[200px] flex-1 rounded-lg border border-ink/20 bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={handleSaveNickname}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark"
              >
                Salva soprannome
              </button>
              {myNickname && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingNickname(false);
                    setNicknameInput('');
                    setNicknameError('');
                  }}
                  className="rounded-lg border border-ink/15 px-3 py-2 text-sm font-medium text-ink transition hover:border-ink/30"
                >
                  Annulla
                </button>
              )}
            </div>
            {nicknameError && (
              <p className="mt-2 text-sm text-accent">{nicknameError}</p>
            )}
            {nicknameSaved && (
              <p className="mt-2 text-sm text-ink-2">
                Soprannome salvato. I tuoi migliori punteggi di oggi e ieri sono stati
                pubblicati, se ne avevi.
              </p>
            )}
          </div>
        )}
      </section>

      {loading && (
        <p className="mt-8 text-sm text-ink-2">Caricamento della classifica...</p>
      )}
      {error && (
        <p className="mt-8 rounded-xl border border-ink/15 bg-surface p-4 text-sm text-ink-2">
          La classifica non è disponibile al momento. Riprova tra poco.
        </p>
      )}

      {!loading && !error && (
        <>
          <div className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Giocatori in classifica">
            <div className="flex items-center gap-3 rounded-xl border border-ink/15 bg-surface p-4 shadow-sm">
              <Users size={20} className="shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="tnum font-display text-2xl font-semibold text-ink">
                  {todayEntries.length.toLocaleString('it-IT')}
                </p>
                <p className="text-sm text-ink-2">giocatori in classifica oggi</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-ink/15 bg-surface p-4 shadow-sm">
              <Trophy size={20} className="shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="tnum font-display text-2xl font-semibold text-ink">
                  {allEntries.length.toLocaleString('it-IT')}
                </p>
                <p className="text-sm text-ink-2">giocatori in classifica di sempre</p>
              </div>
            </div>
          </div>

          <section className="mt-10" aria-label="Classifica di oggi">
            <h2 className="font-display text-2xl font-semibold text-ink">Oggi</h2>
            <p className="mt-1 text-sm text-ink-2">
              I migliori punteggi di oggi, sommati su tutti i giochi. Mostriamo i primi 10
              posti.
            </p>
            {todayEntries.length === 0 ? (
              <p className="mt-3 py-3 text-sm text-ink-2">
                Nessun punteggio oggi. Gioca e pubblica il tuo!
              </p>
            ) : (
              <>
                <Podium entries={todayTop} />
                {todayTop.length > 3 && (
                  <div className="mt-3 rounded-xl border border-ink/15 bg-surface px-1 py-1 shadow-sm">
                    <RankingList
                      entries={todayTop.slice(3)}
                      emptyText=""
                      startRank={4}
                    />
                  </div>
                )}
                <MyPositionRow entries={todayEntries} nickname={myNickname} />
              </>
            )}
          </section>

          <section className="mt-10" aria-label="Classifica di sempre">
            <h2 className="font-display text-2xl font-semibold text-ink">Sempre</h2>
            <p className="mt-1 text-sm text-ink-2">
              I migliori punteggi di sempre: per ogni giocatore, il miglior punteggio in ogni
              gioco. Mostriamo i primi 10 posti.
            </p>
            <div className="mt-3 rounded-xl border border-ink/15 bg-surface px-1 py-1 shadow-sm">
              <RankingList
                entries={allTop}
                emptyText="Nessun punteggio ancora. Gioca e pubblica il tuo!"
                highlightTop
              />
            </div>
            <MyPositionRow entries={allEntries} nickname={myNickname} />
          </section>

          <section className="mt-10" aria-label="I tuoi punti per gioco">
            <h2 className="font-display text-2xl font-semibold text-ink">I tuoi punti per gioco</h2>
            <p className="mt-1 text-sm text-ink-2">
              Qui vedi solo i tuoi punti, per ogni gioco: quelli di oggi e quelli di
              sempre. Non i punti del primo in classifica.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GAME_IDS.map((g) => (
                <div
                  key={g}
                  className="rounded-xl border border-ink/15 bg-surface px-1 py-3 shadow-sm"
                >
                  <h3 className="px-3 font-display text-base font-semibold text-ink">
                    {GAME_NAMES[g]}
                  </h3>
                  <MyGamePoints
                    game={g}
                    nickname={myNickname}
                    todayBoard={perGameToday[g]}
                    allBoard={perGameAll[g]}
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <p className="mt-10 leading-relaxed text-ink-2">
        Vuoi entrare in classifica? Gioca al{' '}
        <button
          type="button"
          onClick={() => onNavigate('/cruciverba/')}
          className="text-accent underline"
        >
          cruciverba del giorno
        </button>{' '}
        e pubblica il tuo punteggio con un soprannome.
      </p>
    </div>
  );
};
