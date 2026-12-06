import React, { useEffect, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import {
  fetchLeaderboard,
  GAME_IDS,
  GAME_NAMES,
  type LeaderboardEntry,
} from '../lib/leaderboard';
import type { GameId } from '../lib/points';

interface ClassificaPageProps {
  onNavigate: (path: string) => void;
}

// La classifica pubblica: i punteggi di tutti i giocatori, con un
// soprannome e senza account. I dati arrivano dal Worker; finché il
// Worker non è pubblicato, la pagina mostra il messaggio di classifica
// non disponibile e resta comunque leggibile.

function EntryRow({ entry, rank }: { entry: LeaderboardEntry; rank: number }) {
  const played = (Object.keys(entry.games) as GameId[])
    .filter((g) => entry.games[g] !== undefined)
    .map((g) => `${GAME_NAMES[g]} ${entry.games[g]}`);
  return (
    <li className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
      <span className="flex min-w-0 items-baseline gap-2.5">
        <span className="tnum w-6 shrink-0 text-right font-medium text-ink-3">{rank}.</span>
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
}: {
  entries: LeaderboardEntry[];
  emptyText: string;
}) {
  if (entries.length === 0) {
    return <p className="py-3 text-sm text-ink-2">{emptyText}</p>;
  }
  return (
    <ol className="divide-y divide-ink/10">
      {entries.map((entry, i) => (
        <EntryRow key={`${entry.nickname}-${i}`} entry={entry} rank={i + 1} />
      ))}
    </ol>
  );
}

export const ClassificaPage: React.FC<ClassificaPageProps> = ({ onNavigate }) => {
  const [today, setToday] = useState<LeaderboardEntry[] | null>(null);
  const [all, setAll] = useState<LeaderboardEntry[] | null>(null);
  const [perGame, setPerGame] = useState<Partial<Record<GameId, LeaderboardEntry[]>>>({});
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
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
        GAME_IDS.map((g) => fetchLeaderboard('all', g)),
      );
      if (cancelled) return;
      const map: Partial<Record<GameId, LeaderboardEntry[]>> = {};
      GAME_IDS.forEach((g, i) => {
        if (gameResults[i].status === 'fulfilled') {
          map[g] = gameResults[i].value.entries.slice(0, 5);
        }
      });
      setPerGame(map);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const loading = !error && (today === null || all === null);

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
          <section className="mt-8" aria-label="Classifica di oggi">
            <h2 className="font-display text-xl font-semibold text-ink">Oggi</h2>
            <p className="mt-1 text-sm text-ink-2">
              I migliori punteggi di oggi, sommati su tutti i giochi.
            </p>
            <div className="mt-3 rounded-xl border border-ink/15 bg-surface px-4">
              <RankingList
                entries={today ?? []}
                emptyText="Nessun punteggio oggi. Gioca e pubblica il tuo!"
              />
            </div>
          </section>

          <section className="mt-10" aria-label="Classifica di sempre">
            <h2 className="font-display text-xl font-semibold text-ink">Sempre</h2>
            <p className="mt-1 text-sm text-ink-2">
              I migliori punteggi di sempre: per ogni giocatore, il miglior punteggio in ogni
              gioco.
            </p>
            <div className="mt-3 rounded-xl border border-ink/15 bg-surface px-4">
              <RankingList
                entries={all ?? []}
                emptyText="Nessun punteggio ancora. Gioca e pubblica il tuo!"
              />
            </div>
          </section>

          <section className="mt-10" aria-label="I migliori per gioco">
            <h2 className="font-display text-xl font-semibold text-ink">I migliori per gioco</h2>
            <p className="mt-1 text-sm text-ink-2">
              I primi cinque soprannomi per ogni gioco, di sempre.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GAME_IDS.map((g) => (
                <div
                  key={g}
                  className="rounded-xl border border-ink/15 bg-surface px-4 py-3"
                >
                  <h3 className="font-display text-base font-semibold text-ink">
                    {GAME_NAMES[g]}
                  </h3>
                  <RankingList
                    entries={perGame[g] ?? []}
                    emptyText="Nessun punteggio ancora."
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
