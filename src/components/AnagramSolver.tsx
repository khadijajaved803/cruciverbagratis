import React, { useRef, useState } from 'react';
import { Search } from 'lucide-react';

const MAX_SHOWN = 200;

/**
 * Risolutore di anagrammi: scrivi le lettere che hai e trova tutte le parole
 * italiane che si possono formare con quelle lettere (ogni lettera si usa
 * al massimo le volte che compare). Il dizionario (60,350 parole italiane,
 * MIT "paroleitaliane" di napolux) si carica solo alla prima ricerca, così
 * la pagina resta veloce.
 */
export const AnagramSolver: React.FC = () => {
  const [letters, setLetters] = useState('');
  const [results, setResults] = useState<string[] | null>(null);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [dictSize, setDictSize] = useState(0);
  const wordsRef = useRef<string[] | null>(null);

  const loadDictionary = async (): Promise<string[] | null> => {
    if (wordsRef.current) return wordsRef.current;
    setStatus('loading');
    try {
      const res = await fetch('/wordlist-it.txt');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const words = text.split('\n').map((w) => w.trim()).filter(Boolean);
      wordsRef.current = words;
      setDictSize(words.length);
      setStatus('ready');
      return words;
    } catch {
      setStatus('error');
      return null;
    }
  };

  const search = async () => {
    const clean = letters.trim().toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length < 2) {
      setResults([]);
      setTotal(0);
      return;
    }
    const words = await loadDictionary();
    if (!words) return;
    const counts: Record<string, number> = {};
    for (const ch of clean) counts[ch] = (counts[ch] ?? 0) + 1;
    const matches = words.filter((w) => {
      if (w.length > clean.length) return false;
      const need: Record<string, number> = {};
      for (const ch of w) {
        need[ch] = (need[ch] ?? 0) + 1;
        if (need[ch] > (counts[ch] ?? 0)) return false;
      }
      return true;
    });
    matches.sort((a, b) => b.length - a.length || a.localeCompare(b, 'it'));
    setTotal(matches.length);
    setResults(matches.slice(0, MAX_SHOWN));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void search();
  };

  return (
    <div className="rounded-xl border border-ink/15 bg-surface p-4 sm:p-5">
      <h2 className="font-display text-2xl font-semibold text-ink">Risolutore di anagrammi</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-2">
        Scrivi le lettere che hai: il risolutore trova tutte le parole italiane che si possono
        formare con quelle lettere. Esempio: <strong>CANE</strong> trova CANE, CAN, ANCE, ACE.
      </p>

      <form onSubmit={onSubmit} className="mt-3 flex flex-wrap gap-2">
        <label htmlFor="anagram-letters" className="sr-only">
          Lettere
        </label>
        <input
          id="anagram-letters"
          type="text"
          value={letters}
          onChange={(e) => setLetters(e.target.value.toUpperCase())}
          placeholder="CANE"
          autoComplete="off"
          autoCapitalize="characters"
          className="tnum min-w-0 flex-1 rounded-lg border border-ink/20 bg-paper px-3 py-2 text-lg font-medium tracking-[0.2em] text-ink placeholder:text-ink-3"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
        >
          <Search size={16} /> {status === 'loading' ? 'Caricamento…' : 'Cerca'}
        </button>
      </form>

      {status === 'loading' && (
        <p className="mt-3 text-sm text-ink-2">Caricamento del dizionario…</p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-accent">
          Il dizionario non si è caricato. Controlla la connessione e riprova.
        </p>
      )}
      {status === 'ready' && (
        <p className="mt-3 text-xs text-ink-3">
          Dizionario di {dictSize.toLocaleString('it-IT')} parole italiane.
        </p>
      )}

      {results !== null && status !== 'loading' && (
        <div className="mt-4">
          {results.length === 0 ? (
            <p className="text-sm text-ink-2">
              Nessuna parola con queste lettere. Prova ad aggiungere o togliere una lettera.
            </p>
          ) : (
            <>
              <p className="text-sm text-ink-2">
                {`${total.toLocaleString('it-IT')} ${total === 1 ? 'parola' : 'parole'} trovate`}
                {total > MAX_SHOWN ? `, mostro le prime ${MAX_SHOWN}` : ''}.
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {results.map((w) => (
                  <li
                    key={w}
                    className="tnum rounded-full border border-ink/20 bg-paper px-3 py-1 text-sm text-ink"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-ink-3">
        Il risolutore trova le parole che si possono formare con le lettere scritte, dalla più
        lunga alla più corta. Dizionario:{' '}
        <a
          href="https://github.com/napolux/paroleitaliane"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          paroleitaliane
        </a>{' '}
        di napolux, licenza MIT.
      </p>
    </div>
  );
};
