import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const InglesePage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Cruciverba inglese facile: impara l'inglese giocando"
        description="Cruciverba inglese facile: schemi semplici in inglese per imparare le parole giocando, gratis online."
        canonicalPath="/cruciverba-in-inglese/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Cruciverba in inglese
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Cruciverba in inglese facile: schemi semplici con parole inglesi di tutti i giorni e
        definizioni chiare, per imparare l'inglese giocando.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: gli schemi in inglese arrivano presto. Intanto puoi
        giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
