// Prerender worker: renders ONE route in jsdom and writes the serialized,
// fully-mounted HTML to dist/<route>/index.html.
// Usage: node scripts/prerender-worker.mjs <route> <distDir> <templatePath> <bundlePath>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const [route, distDir, templatePath, bundlePath] = process.argv.slice(2);

function stubMissingApis(win) {
  if (typeof win.matchMedia !== 'function') {
    win.matchMedia = () => ({
      matches: false,
      media: '',
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
  }
  for (const name of ['IntersectionObserver', 'ResizeObserver']) {
    if (typeof win[name] !== 'function') {
      win[name] = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
  }
  win.scrollTo = () => {};
  if (typeof win.requestAnimationFrame !== 'function') {
    win.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 16);
    win.cancelAnimationFrame = (id) => clearTimeout(id);
  }
}

async function main() {
  const html = readFileSync(templatePath, 'utf8');
  const dom = new JSDOM(html, {
    url: `http://localhost:4173${route}`,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  const { window } = dom;
  stubMissingApis(window);

  // Mark the prerender so date labels stay as placeholders instead of
  // baking the build date into the HTML (see src/components/ClientDate.tsx).
  window.__CRUCIVERBA_PRERENDER__ = true;

  // Let the bundle see this DOM through the usual globals.
  const globals = {
    window,
    document: window.document,
    navigator: window.navigator,
    location: window.location,
    history: window.history,
    HTMLElement: window.HTMLElement,
    Element: window.Element,
    Node: window.Node,
    Event: window.Event,
    CustomEvent: window.CustomEvent,
    MouseEvent: window.MouseEvent,
    KeyboardEvent: window.KeyboardEvent,
    getComputedStyle: window.getComputedStyle.bind(window),
    requestAnimationFrame: window.requestAnimationFrame.bind(window),
    cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
    matchMedia: window.matchMedia.bind(window),
    IntersectionObserver: window.IntersectionObserver,
    ResizeObserver: window.ResizeObserver,
    localStorage: window.localStorage,
    sessionStorage: window.sessionStorage,
    MutationObserver: window.MutationObserver,
    getSelection: window.getSelection.bind(window),
    scrollTo: window.scrollTo,
  };
  for (const [key, value] of Object.entries(globals)) {
    try {
      Object.defineProperty(globalThis, key, { value, writable: true, configurable: true });
    } catch {
      globalThis[key] = value;
    }
  }

  // Fresh import per route so module state does not leak between routes.
  await import(`${pathToFileURL(bundlePath).href}?route=${encodeURIComponent(route)}`);

  // Wait until React has mounted and the DOM has settled: #root has real
  // content and two consecutive polls show no change.
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let lastLen = -1;
  let stable = 0;
  let mounted = false;
  for (let i = 0; i < 40; i++) {
    await sleep(300);
    const len = window.document.getElementById('root')?.innerHTML.length ?? 0;
    if (len > 500) mounted = true;
    if (mounted && len === lastLen) {
      stable++;
      if (stable >= 2) break;
    } else {
      stable = 0;
    }
    lastLen = len;
  }
  if (!mounted) throw new Error(`React did not mount for ${route} (root stayed empty)`);
  await sleep(300);

  const out = dom.serialize();
  const outPath =
    route === '/'
      ? join(distDir, 'index.html')
      : join(distDir, route.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, out);
  console.log(`OK ${route} title=${JSON.stringify(window.document.title)} bytes=${out.length}`);
  // The page may leave timers running (the game clock); the worker's job
  // is done, so exit explicitly instead of waiting on the event loop.
  dom.window.close();
  process.exit(0);
}

main().catch((err) => {
  console.error(`FAIL ${route}: ${err?.message ?? err}`);
  process.exit(1);
});
