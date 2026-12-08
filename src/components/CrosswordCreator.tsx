import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Dices, Download, Link2, Printer, Shuffle, Sparkles } from 'lucide-react';
import QRCode from 'qrcode';
import { CrosswordGame } from './CrosswordGame';
import { PrintableSheet } from './PrintableSheet';
import { downloadPuzzlePdf } from '../lib/puzzlePdf';
import { buildPuzzle, normalizeAnswer, parseWordList } from '../lib/crosswordBuilder';
import type { BuildResult } from '../lib/crosswordBuilder';
import {
  buildShareUrl,
  buildShortPuzzleUrl,
  copyText,
  createShortPuzzleLink,
  encodePositions,
  encodeSharedPuzzle,
  readEditShared,
  validateSharedPuzzle,
  type SharedPuzzleData,
} from '../lib/sharePuzzle';

const EXAMPLE_TITLE = 'Cruciverba di laurea';
const EXAMPLE_TEXT = [
  'TESI: Il documento più salvato del computer',
  'RELATORE: Chi segue la tesi',
  'PIZZA: Con pomodoro e mozzarella',
  'CAFFE: La bevanda scura delle lunghe notti di studio',
  'TRENO: Viaggia sui binari',
  'AULA: Quella giusta era al piano di sopra',
].join('\n');
const EXAMPLE_HIDDEN = 'LAUREATO';

const SIZES = [
  { value: 11, label: 'Piccola · 11×11' },
  { value: 15, label: 'Media · 15×15' },
  { value: 21, label: 'Grande · 21×21' },
];

export const CrosswordCreator: React.FC = () => {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [hidden, setHidden] = useState('');
  const [size, setSize] = useState(15);
  const [result, setResult] = useState<BuildResult | null>(null);
  const [notice, setNotice] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [shortLink, setShortLink] = useState('');
  const [shortBusy, setShortBusy] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [shareNotice, setShareNotice] = useState('');
  const [sizeOpen, setSizeOpen] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sizeOpen) return;
    const onDown = (e: MouseEvent) => {
      if (sizeRef.current && !sizeRef.current.contains(e.target as Node)) setSizeOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSizeOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [sizeOpen]);

  const build = useCallback((wordsText: string, hiddenWord: string, gridSize: number) => {
    const { entries, skipped } = parseWordList(wordsText);
    if (entries.length < 2) {
      setResult(null);
      setNotice(
        'Scrivi almeno due parole, una per riga, con la definizione dopo i due punti o il trattino. Per esempio: LUNA - Il satellite della Terra',
      );
      return;
    }
    const built = buildPuzzle(entries, gridSize, hiddenWord);
    if (!built) {
      setResult(null);
      setNotice(
        'Non si riesce a incrociare queste parole: aggiungi una parola che condivida una lettera con le altre, oppure premi Rimescola per un’altra disposizione.',
      );
      return;
    }
    setResult(built);
    if (built.unplaced.length > 0) {
      setNotice(
        `Parole non inserite: ${built.unplaced.map((u) => u.answer).join(', ')}. Aggiungi una parola che condivida una lettera con loro, oppure premi Rimescola.`,
      );
    } else if (skipped > 0) {
      setNotice(`${skipped} riga saltata: troppo corta o già presente.`);
    } else {
      setNotice('');
    }
  }, []);

  const create = useCallback(() => build(text, hidden, size), [build, text, hidden, size]);

  // "Copia e modifica": un cruciverba aperto da un link si rimanda qui già
  // compilato, così chiunque lo può copiare e cambiare.
  useEffect(() => {
    const edit = readEditShared();
    if (!edit) return;
    setTitle(edit.title);
    setText(edit.text);
    setHidden(edit.hidden);
    setSize(edit.size);
    build(edit.text, edit.hidden, edit.size);
  }, [build]);

  // Il cruciverba da condividere: le parole inserite nella griglia, con le
  // posizioni esatte viste qui, così chi apre il link vede lo stesso schema.
  const shareData = useMemo<SharedPuzzleData | null>(() => {
    if (!result) return null;
    const data: SharedPuzzleData = {
      t: title.trim() || 'Il tuo cruciverba',
      s: result.puzzle.size,
      w: result.puzzle.words.map((w) => [w.answer, w.clue] as [string, string]),
      h: normalizeAnswer(hidden).slice(0, 20),
      p: encodePositions(result.puzzle.words),
    };
    return validateSharedPuzzle(data) ? data : null;
  }, [result, title, hidden]);

  const shareLink = useMemo(
    () => (shareData ? buildShareUrl(encodeSharedPuzzle(shareData)) : null),
    [shareData],
  );

  // Il codice QR del link, generato qui nel browser, senza server.
  useEffect(() => {
    if (!shareLink) {
      setQrDataUrl('');
      return;
    }
    let cancelled = false;
    void QRCode.toDataURL(shareLink, { width: 160, margin: 1 })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [shareLink]);

  const copyLink = useCallback(() => {
    if (!shareLink) return;
    void copyText(shareLink).then((done) => {
      setShareNotice(done ? 'Link copiato.' : 'Non si riesce a copiare il link. Selezionalo e copialo a mano.');
    });
  }, [shareLink]);

  const copyShortLink = useCallback(() => {
    if (!shareData || shortBusy) return;
    setShortBusy(true);
    setShareNotice('');
    void createShortPuzzleLink(shareData)
      .then((res) => {
        if (!res.ok || !res.id) {
          setShareNotice(res.error ?? 'Non si riesce a creare il link corto. Usa il link completo.');
          return;
        }
        const url = buildShortPuzzleUrl(res.id);
        setShortLink(url);
        return copyText(url).then((done) => {
          setShareNotice(done ? 'Link corto copiato.' : 'Link corto creato. Copialo qui sotto.');
        });
      })
      .finally(() => {
        setShortBusy(false);
      });
  }, [shareData, shortBusy]);

  const loadExample = useCallback(() => {
    setTitle(EXAMPLE_TITLE);
    setText(EXAMPLE_TEXT);
    setHidden(EXAMPLE_HIDDEN);
    setSize(15);
    build(EXAMPLE_TEXT, EXAMPLE_HIDDEN, 15);
  }, [build]);

  const reshuffle = useCallback(() => build(text, hidden, size), [build, text, hidden, size]);

  const downloadPdf = useCallback(() => {
    if (!result || pdfBusy) return;
    setPdfBusy(true);
    void downloadPuzzlePdf(result.puzzle, title.trim() || 'Il tuo cruciverba', result.hiddenCells)
      .then(() => {
        setNotice('PDF scaricato. Controlla la cartella Download.');
      })
      .catch(() => {
        setNotice('Non si riesce a scaricare il PDF. Riprova.');
      })
      .finally(() => {
        setPdfBusy(false);
      });
  }, [result, title, pdfBusy]);

  return (
    <div>
      <div className="no-print">
        <label className="block text-sm font-medium text-ink" htmlFor="crea-titolo">
          Titolo
        </label>
        <input
          id="crea-titolo"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Per esempio: Cruciverba di laurea"
          className="mt-1 w-full rounded-lg border border-ink/15 bg-surface px-3 py-2 text-[15px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
        />

        <label className="mt-4 block text-sm font-medium text-ink" htmlFor="crea-parole">
          Parole e definizioni, una per riga
        </label>
        <p className="mt-1 text-xs leading-relaxed text-ink-3">
          Scrivi la parola, poi un trattino o i due punti e la definizione. Per esempio: Luna - Il
          satellite della Terra. Vanno bene anche due colonne incollate da Excel.
        </p>
        <textarea
          id="crea-parole"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder={'LUNA - Il satellite della Terra\nMARE - Bagna le spiagge\nROMA - La capitale d’Italia'}
          className="mt-2 w-full rounded-lg border border-ink/15 bg-surface px-3 py-2 font-mono text-sm leading-relaxed text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
        />

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink" htmlFor="crea-nascosta">
              Parola nascosta <span className="font-normal text-ink-3">(facoltativa)</span>
            </label>
            <input
              id="crea-nascosta"
              type="text"
              value={hidden}
              onChange={(e) => setHidden(e.target.value)}
              placeholder="Per esempio: LAUREATO"
              className="mt-1 w-full rounded-lg border border-ink/15 bg-surface px-3 py-2 text-[15px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
            />
            <p className="mt-1 text-xs leading-relaxed text-ink-3">
              Le caselle cerchiate compongono il messaggio finale.
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink" htmlFor="crea-misura">
              Dimensione della griglia
            </label>
            <div className="relative mt-1" ref={sizeRef}>
              <button
                type="button"
                id="crea-misura"
                aria-haspopup="listbox"
                aria-expanded={sizeOpen}
                onClick={() => setSizeOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-lg border border-ink/15 bg-surface px-3 py-2 text-left text-[15px] text-ink focus:border-accent focus:outline-none"
              >
                <span>{SIZES.find((s) => s.value === size)?.label}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-ink-2 transition-transform ${sizeOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {sizeOpen && (
                <ul
                  role="listbox"
                  aria-label="Dimensione della griglia"
                  className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-ink/15 bg-surface shadow-sm"
                >
                  {SIZES.map((s) => (
                    <li key={s.value}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={s.value === size}
                        onClick={() => {
                          setSize(s.value);
                          setSizeOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-2 text-left text-[15px] hover:bg-raised ${
                          s.value === size ? 'font-medium text-accent' : 'text-ink'
                        }`}
                      >
                        <span>{s.label}</span>
                        {s.value === size && <Check size={16} aria-hidden="true" />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-3">
              Deve stare larga almeno quanto la parola più lunga.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={create}
            className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            <Sparkles size={16} /> Crea il cruciverba
          </button>
          <button
            type="button"
            onClick={loadExample}
            className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
          >
            <Dices size={16} /> Prova l’esempio
          </button>
          {result && (
            <button
              type="button"
              onClick={reshuffle}
              className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised"
            >
              <Shuffle size={16} /> Rimescola
            </button>
          )}
        </div>

        {notice && (
          <p className="mt-3 text-sm leading-relaxed text-ink-2" role="status">
            {notice}
          </p>
        )}
      </div>

      {result && (
        <div className="mt-8">
          <p className="no-print text-sm text-ink-2">
            {`${title.trim() || 'Il tuo cruciverba'} — ${result.puzzle.words.length} parole`}
            {result.unplaced.length > 0 && ` · ${result.unplaced.length} non inserite`}
          </p>
          <div className="no-print mt-4">
            <CrosswordGame
              puzzle={result.puzzle}
              dateLabel={title.trim() || 'Il tuo cruciverba'}
              puzzleDate={new Date()}
              onPlayTomorrow={reshuffle}
              trackStreak={false}
              nextLabel="Crea un altro schema"
              hiddenCells={result.hiddenCells}
            />
          </div>
          {result.hiddenCells.length > 0 && (
            <div className="no-print mt-4">
              <p className="text-sm font-medium text-ink">Parola nascosta</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-3">
                Completa la griglia, poi ricopia qui le lettere delle caselle cerchiate, in ordine.
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.hiddenCells.map((cell) => (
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
              {result.hiddenMissing.length > 0 && (
                <p className="mt-2 text-xs leading-relaxed text-ink-3">
                  Queste lettere non ci sono nella griglia e non si possono segnare:{' '}
                  {result.hiddenMissing.join(', ')}. Aggiungi una parola che le contenga, oppure
                  scegli un’altra parola nascosta.
                </p>
              )}
            </div>
          )}
          <div className="print-only">
            <PrintableSheet
              puzzle={result.puzzle}
              title={title.trim() || 'Il tuo cruciverba'}
              hiddenCells={result.hiddenCells}
            />
          </div>

          <div className="no-print mt-4">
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
          </div>

          {shareData && shareLink && (
            <div className="no-print mt-4 rounded-xl border border-ink/15 bg-surface p-4">
              <p className="font-display text-base font-semibold text-ink">
                Condividi questo cruciverba
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-3">
                Chiunque abbia il link può giocarlo: si apre nel browser e si gioca subito.
              </p>
              <div className="mt-3 flex flex-wrap items-start gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={copyLink}
                      className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
                    >
                      <Link2 size={16} /> Copia link
                    </button>
                    <button
                      type="button"
                      onClick={copyShortLink}
                      disabled={shortBusy}
                      className="flex items-center gap-1.5 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm text-ink hover:bg-raised disabled:opacity-60"
                    >
                      <Copy size={16} /> {shortBusy ? 'Creazione...' : 'Link corto'}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-ink-3">Link di {shareLink.length} caratteri.</p>
                  {shortLink && (
                    <p className="mt-1 break-all text-xs text-ink-2">
                      Link corto: {shortLink}
                    </p>
                  )}
                  {shareNotice && (
                    <p className="mt-1 text-xs text-ink-2" role="status">
                      {shareNotice}
                    </p>
                  )}
                  <p className="mt-2 text-xs font-medium text-ink">
                    Gratis, senza account, senza limiti.
                  </p>
                </div>
                {qrDataUrl && (
                  <img
                    src={qrDataUrl}
                    alt="Codice QR: inquadralo per aprire il cruciverba"
                    width={160}
                    height={160}
                    className="h-32 w-32 shrink-0 rounded-lg border border-ink/10 bg-white p-1"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
