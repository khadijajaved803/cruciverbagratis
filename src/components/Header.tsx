import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS: { label: string; path: string }[] = [
  { label: 'Cruciverba', path: '/' },
  { label: 'Soluzioni', path: '/soluzioni-cruciverba/' },
  { label: 'Crea', path: '/crea-cruciverba-online/' },
  { label: 'Da stampare', path: '/cruciverba-da-stampare/' },
  { label: 'Bambini', path: '/cruciverba-per-bambini/' },
  { label: 'Inglese', path: '/cruciverba-in-inglese/' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="border-b border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go('/')}
            className="flex items-center gap-2.5"
            aria-label="Cruciverba Gratis — home"
          >
            <span className="block h-4 w-4 bg-accent" aria-hidden="true" />
            <span className="font-display text-[22px] font-semibold leading-none text-ink">
              Cruciverba Gratis
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigazione principale">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => go(link.path)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  currentPath === link.path
                    ? 'bg-raised font-medium text-ink'
                    : 'text-ink-2 hover:bg-raised hover:text-ink'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go('/')}
              className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark sm:block"
            >
              Gioca gratis
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-lg p-2 text-ink hover:bg-raised lg:hidden"
              aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-ink/10 py-2 lg:hidden" aria-label="Menu">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => go(link.path)}
                className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                  currentPath === link.path
                    ? 'bg-raised font-medium text-ink'
                    : 'text-ink-2 hover:bg-raised hover:text-ink'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('/')}
              className="mt-1 block w-full rounded-lg bg-accent px-3 py-2 text-left text-sm font-medium text-white"
            >
              Gioca gratis
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
