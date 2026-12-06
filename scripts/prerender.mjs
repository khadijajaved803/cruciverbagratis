// Prerender: after `vite build`, render every route from public/sitemap.xml
// in its own Node child process (scripts/prerender-worker.mjs) and write the
// fully-mounted HTML to dist/<route>/index.html, so each page is static HTML
// with real content for Google and for the first paint. The <script> bundle
// tag is kept, so the client app still boots and hydrates in the browser.
import { execFile } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const CONCURRENCY = 4;

function routesFromSitemap() {
  const xml = readFileSync(join(ROOT, 'public', 'sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const u = new URL(m[1]);
    return u.pathname;
  });
  if (urls.length === 0) throw new Error('No routes found in public/sitemap.xml');
  return urls;
}

function bundleFromShell(shellHtml) {
  const m =
    shellHtml.match(/<script[^>]*type="module"[^>]*src="([^"]+)">/) ||
    shellHtml.match(/<script[^>]*src="([^"]+)"[^>]*type="module">/);
  if (!m) throw new Error('No <script type="module"> bundle found in dist/index.html');
  return join(DIST, m[1].replace(/^\//, ''));
}

function runWorker(route, shellPath, bundle) {
  return new Promise((resolvePromise) => {
    execFile(
      process.execPath,
      [join(ROOT, 'scripts', 'prerender-worker.mjs'), route, DIST, shellPath, bundle],
      { timeout: 120000 },
      (err, stdout, stderr) => {
        const out = (stdout || '').trim();
        if (err) {
          resolvePromise({ route, ok: false, error: (stderr || err.message).trim().split('\n').pop() });
        } else {
          resolvePromise({ route, ok: true, detail: out });
        }
      },
    );
  });
}

async function main() {
  const shellPath = join(DIST, 'index.html');
  const shellHtml = readFileSync(shellPath, 'utf8');
  const bundle = bundleFromShell(shellHtml);
  const routes = routesFromSitemap();
  // /condividi/ non è nella mappa del sito (i cruciverba condivisi non si
  // indicizzano), ma va comunque prerenderizzata per la prima pittura.
  if (!routes.includes('/condividi/')) routes.push('/condividi/');
  const tmp = mkdtempSync(join(tmpdir(), 'cruciverbagratis-prerender-'));
  void tmp;

  const results = [];
  for (let i = 0; i < routes.length; i += CONCURRENCY) {
    const batch = routes.slice(i, i + CONCURRENCY);
    const settled = await Promise.all(batch.map((r) => runWorker(r, shellPath, bundle)));
    results.push(...settled);
  }

  const failed = results.filter((r) => !r.ok);
  for (const r of results) {
    console.log(r.ok ? `OK ${r.route} ${r.detail}` : `FAIL ${r.route}: ${r.error}`);
  }
  rmSync(tmp, { recursive: true, force: true });
  if (failed.length > 0) {
    throw new Error(`${failed.length} route(s) failed to prerender`);
  }
  console.log(`Prerendered ${results.length} routes`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
