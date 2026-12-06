import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const LINKS: { label: string; path: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Classifica', path: '/classifica/' },
  { label: 'Cruciverba del giorno', path: '/cruciverba/' },
  { label: 'Cruciverba per bambini', path: '/cruciverba-per-bambini/' },
  { label: 'Cruciverba per anziani', path: '/cruciverba-per-anziani/' },
  { label: 'Cruciverba da stampare', path: '/cruciverba-da-stampare/' },
  { label: 'Soluzioni cruciverba', path: '/soluzioni-cruciverba/' },
  { label: 'Crea cruciverba online', path: '/crea-cruciverba-online/' },
  { label: 'Crucipuzzle', path: '/crucipuzzle/' },
  { label: 'Impiccato online', path: '/impiccato/' },
  { label: 'Anagrammi online', path: '/anagrammi/' },
  { label: 'Quiz di parole', path: '/quiz-di-parole/' },
  { label: 'Parola del giorno', path: '/parola-del-giorno/' },
  { label: 'Sette lettere', path: '/sette-lettere/' },
  { label: 'Cruciverba crittografato', path: '/cruciverba-crittografato/' },
  { label: 'Catena di parole', path: '/catena-di-parole/' },
  { label: 'Cinque indizi', path: '/cinque-indizi/' },
  { label: 'Quattro gruppi', path: '/quattro-gruppi/' },
  { label: 'Parole crociate a schema libero', path: '/cruciverba-schema-libero/' },
  { label: 'Cruciverba in inglese', path: '/cruciverba-in-inglese/' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/favicon.svg"
                alt=""
                aria-hidden="true"
                className="h-8 w-8 rounded-lg shadow-sm ring-1 ring-ink/10"
              />
              <span className="font-display text-lg font-semibold text-ink">
                Cruciverba <span className="text-accent">Gratis</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">
              Cruciverba online gratis in italiano: il cruciverba del giorno,
              da stampare, per bambini e per anziani, soluzioni e crea cruciverba,
              impiccato, anagrammi, quiz di parole, parola del giorno, sette
              lettere e cruciverba crittografato.
            </p>
          </div>
          <nav aria-label="Pagine del sito">
            <p className="text-sm font-medium text-ink">Pagine</p>
            <ul className="mt-3 space-y-2">
              {LINKS.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-sm text-ink-2 hover:text-ink"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-ink/10 pt-6 text-xs text-ink-3">
          Cruciverba Gratis — giochi di parole in italiano, gratis nel browser.
        </p>
      </div>
    </footer>
  );
};
