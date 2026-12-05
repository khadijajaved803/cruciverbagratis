import React from 'react';
import { SEOHead } from '../components/SEOHead';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const FormatiPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 lg:px-8">
      <SEOHead
        title="Parole crociate a schema libero: schemi senza simmetria"
        description="Parole crociate a schema libero: schemi con caselle nere disposte liberamente, da giocare online gratis."
        canonicalPath="/cruciverba-schema-libero/"
      />
      <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
        Parole crociate a schema libero
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Nello schema libero le caselle nere sono visibili, ma l'autore le ha disposte senza uno
        schema fisso o simmetrico. Qui trovi anche i cruciverba senza schema, i crittografati e
        gli autodefiniti.
      </p>
      <p className="mt-4 leading-relaxed text-ink-2">
        Questa pagina è in costruzione: gli schemi speciali arrivano presto. Intanto puoi giocare
        al{' '}
        <button type="button" onClick={() => onNavigate('/')} className="text-accent underline">
          cruciverba del giorno
        </button>
        .
      </p>
    </div>
  );
};
