import React, { useEffect, useState } from 'react';
import { Menu, Trophy, Volume2, VolumeX, X } from 'lucide-react';
import { setSoundEnabled, soundEnabled } from '../lib/sound';
import { PointsBadge } from './PointsBadge';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS: { label: string; path: string }[] = [
  { label: 'Soluzioni', path: '/soluzioni-cruciverba/' },
  { label: 'Crea', path: '/crea-cruciverba-online/' },
  { label: 'Da stampare', path: '/cruciverba-da-stampare/' },
  { label: 'Bambini', path: '/cruciverba-per-bambini/' },
  { label: 'Inglese', path: '/cruciverba-in-inglese/' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => soundEnabled());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  // Link reali <a href> per il grafo interno indicizzabile: il click resta
  // client-side (preventDefault + onNavigate), ma l'href è un URL vero e
  // l'HTML prerenderizzato contiene link reali.
  const goLink = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    go(path);
  };

  const goGioca = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (currentPath === '/') {
      document.getElementById('gioco')?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', '/#gioco');
    } else {
      onNavigate('/#gioco');
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur transition-shadow ${
        scrolled ? 'shadow-[0_4px_16px_rgba(28,26,23,0.08)]' : ''
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="/"
            onClick={goLink('/')}
            className="flex items-center gap-2.5"
            aria-label="Cruciverba Gratis — home"
          >
            <img
              src="/favicon.svg"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 rounded-xl shadow-sm ring-1 ring-ink/10"
            />
            <span className="font-display text-[20px] font-semibold leading-none text-ink">
              Cruciverba <span className="text-accent">Gratis</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigazione principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={goLink(link.path)}
                aria-current={currentPath === link.path ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm ${
                  currentPath === link.path
                    ? 'bg-ink font-medium text-paper'
                    : 'text-ink-2 hover:bg-raised hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <PointsBadge onNavigate={go} />
            <a
              href="/classifica/"
              onClick={goLink('/classifica/')}
              aria-current={currentPath === '/classifica/' ? 'page' : undefined}
              className={`rounded-full p-2.5 hover:bg-raised ${
                currentPath === '/classifica/' ? 'bg-ink text-paper' : 'text-ink-2 hover:text-ink'
              }`}
              aria-label="Classifica di tutti i giocatori"
              title="Classifica"
            >
              <Trophy size={20} />
            </a>
            <button
              type="button"
              onClick={toggleSound}
              className="hidden rounded-full p-2.5 text-ink-2 hover:bg-raised hover:text-ink lg:block"
              aria-label={soundOn ? 'Disattiva i suoni' : 'Attiva i suoni'}
              aria-pressed={soundOn}
              title={soundOn ? 'Suoni attivi' : 'Suoni disattivati'}
            >
              {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <a
              href="/#gioco"
              onClick={goGioca}
              className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-dark sm:block"
            >
              Gioca gratis
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full p-2 text-ink hover:bg-raised lg:hidden"
              aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-ink/10 py-2 lg:hidden" aria-label="Menu">
            {NAV_LINKS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={goLink(link.path)}
                aria-current={currentPath === link.path ? 'page' : undefined}
                className={`block w-full rounded-full px-3.5 py-2 text-left text-sm ${
                  currentPath === link.path
                    ? 'bg-ink font-medium text-paper'
                    : 'text-ink-2 hover:bg-raised hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#gioco"
              onClick={goGioca}
              className="mt-1 block w-full rounded-full bg-accent px-3 py-2.5 text-left text-sm font-semibold text-white"
            >
              Gioca gratis
            </a>
            <button
              type="button"
              onClick={toggleSound}
              className="mt-1 flex w-full items-center justify-between rounded-full px-3.5 py-2 text-left text-sm text-ink-2 hover:bg-raised hover:text-ink"
              aria-label={soundOn ? 'Disattiva i suoni' : 'Attiva i suoni'}
              aria-pressed={soundOn}
            >
              <span>{soundOn ? 'Suoni attivi' : 'Suoni disattivati'}</span>
              {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
