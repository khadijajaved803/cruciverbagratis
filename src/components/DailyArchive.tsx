import React from 'react';

/** Data in italiano, lunga: "sabato 5 dicembre 2026". */
export function formatItalianDate(date: Date): string {
  return date.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Gli ultimi giorni passati (ieri fino a `count` giorni fa), escluso oggi. */
export function pastArchiveDays(today: Date, count = 30): Date[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (i + 1));
    return d;
  });
}

interface DailyArchiveProps {
  /** I giorni passati da mostrare (oggi escluso). */
  days: Date[];
  /** Il giorno selezionato, o null se si sta giocando il gioco di oggi. */
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  onToday: () => void;
}

/**
 * Archivio dei giorni passati per i giochi del giorno: una lista semplice
 * con la data e un pulsante "Gioca" per ogni giorno. Le partite
 * dell'archivio sono solo per divertimento e non assegnano punti.
 */
export const DailyArchive: React.FC<DailyArchiveProps> = ({
  days,
  selectedDate,
  onSelect,
  onToday,
}) => {
  const selectedKey = selectedDate ? selectedDate.toDateString() : null;
  return (
    <section className="no-print mt-10" aria-label="Archivio">
      <h2 className="font-display text-xl font-semibold text-ink">Archivio dei giorni passati</h2>
      <p className="mt-1 text-sm text-ink-2">
        Gli ultimi 30 giorni, sempre gratis. Scegli un giorno e gioca la sua partita. Le partite
        dell'archivio sono solo per divertimento e non assegnano punti.
      </p>
      {selectedDate && (
        <button
          type="button"
          onClick={onToday}
          className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
        >
          Torna al gioco di oggi
        </button>
      )}
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {days.map((d) => {
          const isSelected = selectedKey === d.toDateString();
          return (
            <li
              key={d.getTime()}
              className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 ${
                isSelected ? 'border-ink bg-ink' : 'border-ink/15 bg-surface'
              }`}
            >
              <span className={`tnum text-sm ${isSelected ? 'text-paper' : 'text-ink'}`}>
                {formatItalianDate(d)}
              </span>
              <button
                type="button"
                onClick={() => onSelect(d)}
                disabled={isSelected}
                aria-pressed={isSelected}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium ${
                  isSelected
                    ? 'bg-paper/20 text-paper'
                    : 'bg-accent text-white hover:bg-accent-dark'
                }`}
              >
                {isSelected ? 'In corso' : 'Gioca'}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
