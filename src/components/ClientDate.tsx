import React, { useEffect, useState } from 'react';

interface ClientDateProps {
  /** The date text to show, e.g. "lunedì 14 dicembre 2026". */
  label: string;
  /** Shown until the component mounts in the browser. Defaults to a
   *  non-breaking space so the line keeps its height and nothing shifts. */
  fallback?: string;
}

/**
 * Renders a date label only in the visitor's browser.
 *
 * Pages are prerendered to static HTML at build time by fully mounting the
 * app in jsdom (scripts/prerender-worker.mjs), so a date rendered then is
 * the build date. When the page loads days later, the visitor briefly sees
 * that stale date before React re-renders with today. The prerender worker
 * sets window.__CRUCIVERBA_PRERENDER__, and this component keeps the
 * fallback while it is set, so no date is baked into the HTML. In a real
 * browser the flag is absent and today's date appears on mount.
 */
export const ClientDate: React.FC<ClientDateProps> = ({ label, fallback = '\u00A0' }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isPrerender = (
      window as unknown as { __CRUCIVERBA_PRERENDER__?: boolean }
    ).__CRUCIVERBA_PRERENDER__;
    if (isPrerender) return;
    setMounted(true);
  }, []);

  return <>{mounted ? label : fallback}</>;
};
