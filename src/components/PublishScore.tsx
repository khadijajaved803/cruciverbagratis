import React, { useState } from 'react';
import { getNickname, saveNickname, submitScore } from '../lib/leaderboard';
import type { GameId } from '../lib/points';

interface PublishScoreProps {
  gameId: GameId;
  points: number;
  /** Data del puzzle, YYYY-MM-DD. */
  date: string;
  /** False per le partite dell'archivio: non si pubblica nulla. */
  isToday: boolean;
}

// Pubblica il punteggio del giorno nella classifica pubblica, con un
// soprannome. Si mostra solo per la partita di oggi e solo se si sono
// guadagnati punti (> 0). Le partite dell'archivio non si pubblicano.
export const PublishScore: React.FC<PublishScoreProps> = ({ gameId, points, date, isToday }) => {
  const [nickname, setNickname] = useState(() => getNickname());
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [kept, setKept] = useState<number | null>(null);
  const [error, setError] = useState('');

  if (!isToday || points <= 0) return null;

  const submit = async () => {
    const name = nickname.trim();
    if (name.length < 1 || name.length > 20) {
      setError('Scegli un soprannome da 1 a 20 caratteri.');
      return;
    }
    setBusy(true);
    setError('');
    const result = await submitScore(name, gameId, points, date);
    setBusy(false);
    if (result.ok) {
      saveNickname(name);
      setKept(result.kept ?? points);
      setDone(true);
    } else {
      setError(result.error ?? 'Non si riesce a pubblicare il punteggio. Riprova.');
    }
  };

  if (done) {
    return (
      <div className="mt-3 rounded-lg border border-ink/15 bg-raised p-3">
        <p className="text-sm text-ink-2">
          Punteggio pubblicato!{' '}
          <span className="tnum font-medium text-accent">{kept} punti</span> nella classifica
          pubblica.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-lg border border-ink/15 bg-raised p-3">
      <p className="text-sm font-medium text-ink">Pubblica il tuo punteggio nella classifica</p>
      <p className="mt-0.5 text-xs text-ink-2">Basta un soprannome, nessun account.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value.slice(0, 20))}
          placeholder="Scegli un soprannome"
          maxLength={20}
          aria-label="Soprannome"
          className="min-w-0 flex-1 rounded-lg border border-ink/20 bg-surface px-3 py-2 text-sm text-ink"
        />
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
        >
          {busy ? 'Pubblicazione...' : 'Pubblica il tuo punteggio'}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-accent">{error}</p>}
    </div>
  );
};
