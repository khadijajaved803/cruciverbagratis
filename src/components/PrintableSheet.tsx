import React, { useMemo } from 'react';
import type { Puzzle } from '../data/puzzles';

interface PrintableSheetProps {
  puzzle: Puzzle;
  /** Sheet title, e.g. "Cruciverba del giorno — sabato 5 dicembre 2026 — Facile". */
  title: string;
}

/**
 * A static, print-friendly crossword sheet: blank grid + clues on page one,
 * the solution on page two. Everything else on the page is wrapped in
 * `.no-print`, so printing the page prints only this sheet.
 */
export const PrintableSheet: React.FC<PrintableSheetProps> = ({ puzzle, title }) => {
  const size = puzzle.size;

  const numbers = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of puzzle.words) {
      map.set(`${w.row},${w.col}`, w.number);
    }
    return map;
  }, [puzzle]);

  const across = puzzle.words
    .filter((w) => w.direction === 'across')
    .sort((a, b) => a.number - b.number);
  const down = puzzle.words
    .filter((w) => w.direction === 'down')
    .sort((a, b) => a.number - b.number);

  const renderGrid = (filled: boolean) => (
    <div
      className="grid w-full"
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      role="presentation"
    >
      {puzzle.grid.map((rowStr, r) =>
        rowStr.split('').map((ch, c) => {
          const black = ch === '#';
          const num = numbers.get(`${r},${c}`);
          return (
            <div
              key={`${r}-${c}`}
              className={`relative aspect-square w-full border border-ink/50 ${
                black ? 'print-sheet-cell-black bg-ink' : 'bg-white'
              }`}
            >
              {num !== undefined && !black && (
                <span className="absolute left-[2px] top-[1px] text-[9px] leading-none text-ink">
                  {num}
                </span>
              )}
              {filled && !black && (
                <span className="absolute inset-0 flex items-center justify-center font-sans text-lg font-medium uppercase text-ink">
                  {ch}
                </span>
              )}
            </div>
          );
        }),
      )}
    </div>
  );

  const renderClues = () => (
    <div className="mt-4 grid grid-cols-1 gap-6 text-[13px] leading-relaxed sm:grid-cols-2">
      <div>
        <h3 className="font-display text-base font-semibold text-ink">Orizzontali</h3>
        <ol className="mt-2 space-y-1">
          {across.map((w) => (
            <li key={w.number}>
              <span className="tnum font-medium">{w.number}.</span> {w.clue}{' '}
              <span className="tnum">({w.answer.length})</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="font-display text-base font-semibold text-ink">Verticali</h3>
        <ol className="mt-2 space-y-1">
          {down.map((w) => (
            <li key={w.number}>
              <span className="tnum font-medium">{w.number}.</span> {w.clue}{' '}
              <span className="tnum">({w.answer.length})</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[720px]">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <p className="mt-1 text-sm text-ink-2">
        {`${size} × ${size} · ${puzzle.words.length} definizioni · Griglia vuota e definizioni qui sotto, soluzione alla pagina dopo.`}
      </p>
      <div className="mt-4">{renderGrid(false)}</div>
      {renderClues()}

      <div className="print-sheet-solution mt-8">
        <h2 className="font-display text-xl font-semibold text-ink">{`Soluzione — ${title}`}</h2>
        <div className="mt-4">{renderGrid(true)}</div>
        <div className="mt-4 grid grid-cols-1 gap-6 text-[13px] leading-relaxed sm:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-semibold text-ink">Orizzontali</h3>
            <ol className="mt-2 space-y-1">
              {across.map((w) => (
                <li key={w.number}>
                  <span className="tnum font-medium">{w.number}.</span> {w.answer}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-ink">Verticali</h3>
            <ol className="mt-2 space-y-1">
              {down.map((w) => (
                <li key={w.number}>
                  <span className="tnum font-medium">{w.number}.</span> {w.answer}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
