import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const AnzianiPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba anziani: schemi facili con lettere grandi"
        description="Cruciverba anziani: schemi facili con parole familiari, definizioni brevi e lettere grandi, gratis online."
        canonicalPath="/cruciverba-per-anziani/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Cruciverba per anziani
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Cruciverba facilitati per anziani: parole semplici e familiari, definizioni brevi e
        immediate, lettere grandi e facilmente leggibili, con le soluzioni complete incluse.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: gli schemi per anziani arrivano presto. Intanto puoi
        giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
