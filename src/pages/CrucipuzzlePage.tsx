import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const CrucipuzzlePage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Crucipuzzle: trova le parole nascoste"
        description="Crucipuzzle gratis online: trova le parole nascoste nella griglia, ogni giorno un nuovo schema."
        canonicalPath="/crucipuzzle/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Crucipuzzle
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Il crucipuzzle è la ricerca di parole: le parole sono nascoste nella griglia, in
        orizzontale, in verticale e in diagonale, e devi trovarle tutte.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: il gioco arriva presto. Intanto puoi giocare al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
