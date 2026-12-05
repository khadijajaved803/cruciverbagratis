import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const StamparePage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba da stampare: schemi gratis in PDF"
        description="Cruciverba da stampare gratis: schemi in PDF da stampare a casa o a scuola, con soluzioni."
        canonicalPath="/cruciverba-da-stampare/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Cruciverba da stampare
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Cruciverba da stampare gratis: la griglia vuota e le definizioni su un foglio, in genere
        A4, e la soluzione su un secondo foglio. Per casa, per la scuola e per i viaggi.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: gli schemi stampabili arrivano presto. Intanto puoi
        giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>{' '}
        e stamparlo con il tasto Stampa.
      </p>
    </div>
  );
};
