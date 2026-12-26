import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

type FooterLink = { label: string; path: string };

const IMPORTANT_LINKS: FooterLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Soluzioni', path: '/soluzioni-cruciverba/' },
  { label: 'Crea', path: '/crea-cruciverba-online/' },
  { label: 'Da stampare', path: '/cruciverba-da-stampare/' },
  { label: 'Bambini', path: '/cruciverba-per-bambini/' },
  { label: 'Anziani', path: '/cruciverba-per-anziani/' },
  { label: 'Inglese', path: '/cruciverba-in-inglese/' },
  { label: 'Schema libero', path: '/cruciverba-schema-libero/' },
];

const GAME_LINKS: FooterLink[] = [
  { label: 'Cruciverba del giorno', path: '/#gioco' },
  { label: 'Crucipuzzle', path: '/crucipuzzle/' },
  { label: 'Impiccato', path: '/impiccato/' },
  { label: 'Anagrammi', path: '/anagrammi/' },
  { label: 'Quiz di parole', path: '/quiz-di-parole/' },
  { label: 'Parola del giorno', path: '/parola-del-giorno/' },
  { label: 'Sette lettere', path: '/sette-lettere/' },
  { label: 'Cruciverba crittografato', path: '/cruciverba-crittografato/' },
  { label: 'Catena di parole', path: '/catena-di-parole/' },
  { label: 'Cinque indizi', path: '/cinque-indizi/' },
  { label: 'Quattro gruppi', path: '/quattro-gruppi/' },
  { label: 'Classifica', path: '/classifica/' },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: 'Chi siamo', path: '/chi-siamo/' },
  { label: 'Contatti', path: '/contatti/' },
  { label: 'Privacy', path: '/privacy/' },
  { label: 'Termini di utilizzo', path: '/termini/' },
  { label: 'Disclaimer', path: '/disclaimer/' },
];

function FooterColumn({
  heading,
  links,
  onNavigate,
}: {
  heading: string;
  links: FooterLink[];
  onNavigate: (path: string) => void;
}) {
  return (
    <nav aria-label={heading}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{heading}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={`${heading}-${link.path}`}>
            <a
              href={link.path}
              onClick={(e: React.MouseEvent) => {
                // Link reale per il grafo interno, navigazione client-side.
                e.preventDefault();
                onNavigate(link.path);
              }}
              className="text-sm text-ink-2 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t-2 border-accent/70 bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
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
              da stampare, per bambini e per anziani, soluzioni e crea
              cruciverba. Undici giochi di parole gratuiti nel browser,
              dal cruciverba all&apos;impiccato, con la classifica dei
              giocatori pi&ugrave; bravi.
            </p>
          </div>
          <FooterColumn
            heading="Pagine importanti"
            links={IMPORTANT_LINKS}
            onNavigate={onNavigate}
          />
          <FooterColumn
            heading="Giochi"
            links={GAME_LINKS}
            onNavigate={onNavigate}
          />
          <FooterColumn
            heading="Legali"
            links={LEGAL_LINKS}
            onNavigate={onNavigate}
          />
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Cruciverba Gratis. Tutti i diritti riservati.</p>
          <p>Giochi di parole in italiano, gratis nel browser, senza registrazione.</p>
        </div>
      </div>
    </footer>
  );
};
