// Gioca a un cruciverba condiviso con un link.
// Il cruciverba arriva in due modi:
//  - #p=... : il cruciverba è dentro il link (compresso), niente server.
//  - ?id=... : il codice corto, il cruciverba si scarica dal Worker.
// La pagina non si indicizza (noindex) e non è nella mappa del sito:
// i cruciverba condivisi sono di chi li crea, non pagine del sito.
import React, { useCallback, useEffect, useState } from 'react';
import { Download, ListChecks, Pencil, Printer } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { CrosswordGame } from '../components/CrosswordGame';
import { PrintableSheet } from '../components/PrintableSheet';
import { downloadPuzzlePdf } from '../lib/puzzlePdf';
import { buildPuzzle, buildPuzzleFromPositions, type BuildResult } from '../lib/crosswordBuilder';
import {
  decodePositions,
  decodeSharedPuzzle,
  saveEditShared,
  validateSharedPuzzle,
  type SharedPuzzleData,
} from '../lib/sharePuzzle';
import { LEADERBOARD_API_URL } from '../lib/leaderboard';

interface PageProps {
  onNavigate: (path: string) => void;
}

type Status = 'loading' | 'ready' | 'empty' | 'error';

// Un codice stabile per salvare la partita: lo stesso link dà sempre lo
// stesso codice, così la partita si ritrova anche dopo un ricaricamento.
function fnv1a(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export const CondividiPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [status, setStatus] = useState<Status>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<SharedPuzzleData | null>(null);
  const [built, setBuilt] = useState<BuildResult | null>(null);
  const [wordBankOpen, setWordBankOpen] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const loadData = useCallback((shared: SharedPuzzleData, id: string) => {
    // Con le posizioni, la griglia è quella esatta del creatore: stesse
    // caselle nere, stesse parole, stessi numeri. Senza posizioni (link
    // vecchi), la griglia si ricostruisce dalle parole come prima.
    const positions = decodePositions(shared);
    const result = positions
      ? buildPuzzleFromPositions(
          shared.w.map(([answer, clue], i) => ({
            answer,
            clue,
            row: positions[i].row,
            col: positions[i].col,
            dir: positions[i].direction === 'across' ? 0 : 1,
          })),
          shared.s,
          shared.h,
        )
      : buildPuzzle(
          shared.w.map(([answer, clue]) => ({ answer, clue })),
          shared.s,
          shared.h,
        );
    if (!result) {
      setStatus('error');
      setErrorMsg('Non si riesce a costruire questo cruciverba.');
      return;
    }
    // La griglia si ricostruisce dalle parole: il codice stabile fa sì che
    // la partita salvata si ritrovi a ogni apertura dello stesso link.
    result.puzzle = { ...result.puzzle, id };
    setData(shared);
    setBuilt(result);
    setStatus('ready');
  }, []);

  useEffect(() => {
    const hash = window.location.hash || '';
    if (hash.startsWith('#p=')) {
      const payload = hash.slice(3);
      const shared = decodeSharedPuzzle(payload);
      if (!shared) {
        setStatus('error');
        setErrorMsg('Questo link è rotto o incompleto. Chiedi a chi te lo ha mandato di copiarlo di nuovo.');
        return;
      }
      loadData(shared, `condiviso-p-${fnv1a(payload)}`);
      return;
    }
    const params = new URLSearchParams(window.location.search || '');
    const id = params.get('id') || '';
    if (id) {
      let cancelled = false;
      void (async () => {
        try {
          const res = await fetch(`${LEADERBOARD_API_URL}/puzzle?id=${encodeURIComponent(id)}`);
          if (cancelled) return;
          if (res.status === 404) {
            setStatus('error');
            setErrorMsg('Questo cruciverba non esiste o è stato rimosso.');
            return;
          }
          if (!res.ok) throw new Error('unavailable');
          const shared: unknown = await res.json();
          if (cancelled) return;
          if (!validateSharedPuzzle(shared)) {
            setStatus('error');
            setErrorMsg('Questo cruciverba non si riesce a leggere.');
            return;
          }
          loadData(shared, `condiviso-${id}`);
        } catch {
          if (cancelled) return;
          setStatus('error');
          setErrorMsg('Non si riesce a caricare il cruciverba. Controlla la connessione e riprova.');
        }
      })();
      return () => {
        cancelled = true;
      };
    }
    setStatus('empty');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const downloadPdf = useCallback(() => {
    if (!built || !data || pdfBusy) return;
    setPdfBusy(true);
    void downloadPuzzlePdf(built.puzzle, data.t, built.hiddenCells)
      .then(() => {
        setNotice('PDF scaricato. Controlla la cartella Download.');
      })
      .catch(() => {
        setNotice('Non si riesce a scaricare il PDF. Riprova.');
      })
      .finally(() => {
        setPdfBusy(false);
      });
  }, [built, data, pdfBusy]);

  const copyAndEdit = useCallback(() => {
    if (!data) return;
    saveEditShared({
      title: data.t,
      text: data.w.map(([answer, clue]) => `${answer}: ${clue}`).join('\n'),
      hidden: data.h,
      size: data.s,
    });
    onNavigate('/crea-cruciverba-online/');
  }, [data, onNavigate]);

  const title = data?.t ?? 'Gioca al cruciverba';

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Gioca al cruciverba — Cruciverba Gratis"
        description="Gioca a un cruciverba creato da qualcuno e condiviso con un link. Gratis, senza account."
        canonicalPath="/condividi/"
        noindex
      />
      <h1 className="font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[44px]">{title}</h1>

      {status === 'loading' && (
        <p className="mt-4 text-sm leading-relaxed text-ink-2">Caricamento del cruciverba...</p>
      )}

      {status === 'empty' && (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-ink-2">
            Qui non c'è nessun cruciverba da giocare. Apri il link che ti hanno mandato, oppure
            crea il tuo e condividilo con chi vuoi.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/crea-cruciverba-online/')}
            className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Crea il tuo cruciverba
          </button>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-ink-2">{errorMsg}</p>
          <button
            type="button"
            onClick={() => onNavigate('/crea-cruciverba-online/')}
            className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Crea il tuo cruciverba
          </button>
        </div>
      )}

      {status === 'ready' && built && data && (
        <div className="mt-4">
          <p className="no-print leading-relaxed text-ink-2">
            Un cruciverba condiviso da qualcuno. Giocalo gratis, senza account, e condividilo a
            tua volta. {`${built.puzzle.words.length} parole`}
            {built.unplaced.length > 0 && ` · ${built.unplaced.length} non inserite`}
          </p>

          <div className="no-print mt-4">
            <button
              type="button"
              onClick={() => setWordBankOpen((v) => !v)}
              aria-expanded={wordBankOpen}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <ListChecks size={16} /> {wordBankOpen ? 'Nascondi le parole' : 'Banca delle parole'}
            </button>
            {wordBankOpen && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {built.puzzle.words.map((w) => (
                  <span
                    key={`${w.direction}-${w.number}`}
                    className="tnum rounded-lg border border-ink/15 bg-surface px-2 py-1 text-xs text-ink-2"
                  >
                    {w.answer} ({w.answer.length})
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="no-print mt-6">
            <CrosswordGame
              puzzle={built.puzzle}
              dateLabel={data.t}
              puzzleDate={new Date()}
              onPlayTomorrow={() => onNavigate('/crea-cruciverba-online/')}
              trackStreak={false}
              nextLabel="Crea il tuo cruciverba"
              hiddenCells={built.hiddenCells}
            />
          </div>

          {built.hiddenCells.length > 0 && (
            <div className="no-print mt-4">
              <p className="text-sm font-medium text-ink">Parola nascosta</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-3">
                Completa la griglia, poi ricopia qui le lettere delle caselle cerchiate, in ordine.
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {built.hiddenCells.map((cell) => (
                  <span
                    key={cell.index}
                    className="tnum flex h-9 w-9 items-center justify-center rounded-lg border border-ink/20 bg-surface text-sm text-ink"
                  >
                    <span className="sr-only">Lettera {cell.index}</span>
                    <span aria-hidden="true" className="text-[10px] text-ink-3">
                      {cell.index}
                    </span>
                  </span>
                ))}
              </div>
              {built.hiddenMissing.length > 0 && (
                <p className="mt-2 text-xs leading-relaxed text-ink-3">
                  Queste lettere non ci sono nella griglia e non si possono segnare:{' '}
                  {built.hiddenMissing.join(', ')}.
                </p>
              )}
            </div>
          )}

          <div className="print-only">
            <PrintableSheet puzzle={built.puzzle} title={data.t} hiddenCells={built.hiddenCells} />
          </div>

          <div className="no-print mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Printer size={16} /> Stampa il cruciverba
            </button>
            <button
              type="button"
              onClick={downloadPdf}
              disabled={pdfBusy}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised disabled:opacity-60"
            >
              <Download size={16} /> {pdfBusy ? 'Scaricamento...' : 'Scarica PDF'}
            </button>
            <button
              type="button"
              onClick={copyAndEdit}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Pencil size={16} /> Copia e modifica
            </button>
          </div>

          {notice && (
            <p className="no-print mt-3 text-sm leading-relaxed text-ink-2" role="status">
              {notice}
            </p>
          )}

          <p className="no-print mt-6 text-sm leading-relaxed text-ink-3">
            Ti piace?{' '}
            <button
              type="button"
              onClick={() => onNavigate('/crea-cruciverba-online/')}
              className="text-accent underline"
            >
              Crea il tuo cruciverba
            </button>{' '}
            e condividilo con un link.
          </p>
        </div>
      )}
    </div>
  );
};
