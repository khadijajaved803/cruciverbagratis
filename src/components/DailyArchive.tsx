import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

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

/** Chiave giorno per confrontare due date senza l'orario. */
function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** I nomi dei giorni della settimana, da lunedì a domenica. */
const WEEKDAYS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'];

interface DailyArchiveProps {
  /** I giorni passati da mostrare (oggi escluso). */
  days: Date[];
  /** Il giorno selezionato, o null se si sta giocando il gioco di oggi. */
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  onToday: () => void;
}

/**
 * Archivio dei giorni passati per i giochi del giorno: una sola icona di
 * calendario che apre un calendario mensile. Gli ultimi 30 giorni sono
 * cliccabili, oggi riporta al gioco di oggi, i giorni futuri e quelli più
 * vecchi di 30 giorni sono disattivati. Le partite dell'archivio sono solo
 * per divertimento e non assegnano punti.
 */
export const DailyArchive: React.FC<DailyArchiveProps> = ({
  days,
  selectedDate,
  onSelect,
  onToday,
}) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Oggi è il giorno dopo l'ultimo giorno dell'archivio (ieri).
  const today = useMemo(() => {
    if (days.length === 0) return new Date();
    const d = new Date(days[0]);
    d.setDate(d.getDate() + 1);
    return d;
  }, [days]);
  const todayKey = dayKey(today);
  const minDate = days.length > 0 ? days[days.length - 1] : null;
  const playableKeys = useMemo(() => new Set(days.map(dayKey)), [days]);
  const selectedKey = selectedDate ? dayKey(selectedDate) : null;

  // Il mese mostrato nel calendario, all'inizio quello di oggi.
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  useEffect(() => {
    setView({ year: today.getFullYear(), month: today.getMonth() });
  }, [today]);

  // Chiude il calendario con un clic fuori o con il tasto Esc.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open ]);

  const firstOfMonth = new Date(view.year, view.month, 1);
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  // La settimana italiana comincia di lunedì: 0 = lunedì, 6 = domenica.
  const leadBlanks = (firstOfMonth.getDay() + 6) % 7;
  const monthLabel = firstOfMonth.toLocaleDateString('it-IT', {
    month: 'long',
    year: 'numeric',
  });

  const canPrev =
    minDate !== null &&
    (view.year > minDate.getFullYear() ||
      (view.year === minDate.getFullYear() && view.month > minDate.getMonth()));
  const canNext =
    view.year < today.getFullYear() ||
    (view.year === today.getFullYear() && view.month < today.getMonth());

  const shiftMonth = (delta: number) => {
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const pickDay = (d: Date) => {
    const key = dayKey(d);
    setOpen(false);
    if (key === todayKey) {
      onToday();
    } else if (playableKeys.has(key)) {
      onSelect(d);
    }
  };

  return (
    <section className="no-print mt-10" aria-label="Archivio">
      <h2 className="font-display text-2xl font-semibold text-ink">Archivio dei giorni passati</h2>
      <p className="mt-1 text-sm text-ink-2">
        Gli ultimi 30 giorni, sempre gratis. Tocca l'icona del calendario e scegli un giorno. Le
        partite dell'archivio sono solo per divertimento e non assegnano punti.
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
      <div className="relative mt-3 inline-block" ref={panelRef}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Apri il calendario dell'archivio"
          aria-expanded={open}
          className={`rounded-full border p-3 shadow-sm transition ${
            open
              ? 'border-ink bg-ink text-paper'
              : 'border-ink/15 bg-surface text-ink hover:border-ink/30 hover:bg-raised'
          }`}
        >
          <CalendarDays size={22} />
        </button>
        {open && (
          <div
            role="dialog"
            aria-label="Calendario dell'archivio"
            className="absolute left-0 top-full z-30 mt-2 w-[320px] max-w-[calc(100vw-3rem)] rounded-2xl border border-ink/15 bg-surface p-4 shadow-[0_12px_32px_rgba(28,26,23,0.12)]"
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                disabled={!canPrev}
                aria-label="Mese precedente"
                className="rounded-full p-1.5 text-ink-2 hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft size={18} />
              </button>
              <p className="font-display text-lg font-semibold capitalize text-ink">
                {monthLabel}
              </p>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                disabled={!canNext}
                aria-label="Mese successivo"
                className="rounded-full p-1.5 text-ink-2 hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1" aria-hidden="true">
              {WEEKDAYS.map((w) => (
                <span
                  key={w}
                  className="flex h-9 items-center justify-center text-xs font-medium text-ink-3"
                >
                  {w}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: leadBlanks }, (_, i) => (
                <span key={`blank-${i}`} aria-hidden="true" />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const d = new Date(view.year, view.month, i + 1);
                const key = dayKey(d);
                const isToday = key === todayKey;
                const isSelected = key === selectedKey;
                const isPlayable = isToday || playableKeys.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => pickDay(d)}
                    disabled={!isPlayable}
                    aria-label={formatItalianDate(d)}
                    aria-current={isToday ? 'date' : undefined}
                    aria-pressed={isSelected}
                    className={`tnum mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm transition ${
                      isSelected
                        ? 'bg-accent font-semibold text-white'
                        : isToday
                          ? 'bg-accent/10 font-semibold text-accent ring-1 ring-accent'
                          : isPlayable
                            ? 'text-ink hover:bg-raised'
                            : 'cursor-default text-ink-3/40'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 border-t border-ink/10 pt-3 text-center text-xs text-ink-2">
              {selectedDate
                ? `Partita del ${formatItalianDate(selectedDate)}`
                : `Oggi: ${formatItalianDate(today)}`}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
