import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const BambiniPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba per bambini: schemi facili e divertenti"
        description="Cruciverba per bambini: schemi facili con parole semplici e definizioni chiare, gratis online, da giocare e da stampare."
        canonicalPath="/cruciverba-per-bambini/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Cruciverba per bambini
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Cruciverba facili per bambini, con parole corte e familiari, definizioni semplici e
        griglie piccole. Un gioco per imparare nuove parole divertendosi.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: gli schemi per bambini arrivano presto. Intanto puoi
        giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
