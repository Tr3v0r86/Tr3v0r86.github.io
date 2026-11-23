// Serves the repo root, opens the three.js scene in Playwright Chromium and saves a 2400x1800 PNG.
// Usage: node handoff/daybook-hardware-render/scene/render.mjs [out.png]
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const out = process.argv[2] || '/private/tmp/claude-502/-Users-trevorcardozo-Documents-Trevor-Second-Brain-personal-repos-esp-devwork/36878d78-8f97-4513-8595-ea6fbf4307a6/scratchpad/daybook-render.png';
const types = {'.html': 'text/html', '.webp': 'image/webp', '.js': 'text/javascript'};
const server = createServer(async (req, res) => {
  try { const f = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!f.startsWith(root)) throw 0;
    res.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); res.end(await readFile(f)); }
  catch { res.statusCode = 404; res.end(); }
}).listen(0);
await new Promise(r => server.once('listening', r));
const browser = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl']});
const page = await browser.newPage({viewport: {width: 2400, height: 1800}, deviceScaleFactor: 1});
page.on('console', m => console.log('[page]', m.text())); page.on('pageerror', e => console.error('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/handoff/daybook-hardware-render/scene/index.html`);
await page.waitForFunction(() => window.__ready, null, {timeout: 120000});
await page.locator('canvas').screenshot({path: out});
await browser.close(); server.close(); console.log('saved', out);
