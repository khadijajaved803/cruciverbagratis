import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { getPoints, POINTS_EVENT } from '../lib/points';

/** Punti totali nel header: una stella e il totale, aggiornato a ogni
 *  assegnazione (evento 'cg-points'). Un tocco porta alla home e scorre
 *  fino alla sezione "I tuoi punti" (id="punti"). La navigazione rende la
 *  home dopo il re-render, quindi il tocco riprova finché la sezione non
 *  c'è, poi scorre fino a essa. */
export const PointsBadge: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [total, setTotal] = useState(() => getPoints().total);

  useEffect(() => {
    const refresh = () => setTotal(getPoints().total);
    window.addEventListener(POINTS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(POINTS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const goToPoints = () => {
    onNavigate('/');
    let tries = 0;
    const attempt = () => {
      const el = document.getElementById('punti');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (++tries < 10) window.setTimeout(attempt, 100);
    };
    window.setTimeout(attempt, 50);
  };

  return (
    <button
      type="button"
      onClick={goToPoints}
      aria-label={`I tuoi punti: ${total}`}
      title="I tuoi punti"
      className="flex items-center gap-1 rounded-full px-2.5 py-2 text-sm text-ink-2 hover:bg-raised hover:text-ink"
    >
      <Star size={16} className="text-accent" fill="currentColor" aria-hidden="true" />
      <span className="tnum font-medium text-ink">{total.toLocaleString('it-IT')}</span>
    </button>
  );
};
