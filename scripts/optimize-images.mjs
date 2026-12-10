// Resizes assets/gen/*.jpg to web-sized .webp files using headless Chrome (no extra dependencies).
// Run: node scripts/optimize-images.mjs      (set CHROME=<path> if Chrome is installed elsewhere)
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets/gen');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
// target width per image; anything not listed gets 900
const WIDTH = { motion: 2000, quote: 2000, tecton: 900, bruma: 900, verde: 900, plant1: 600, plant2: 600, plant3: 600, zestra: 720 };
// optional crop [x, y, w, h] as fractions of the source, applied before resizing
const CROP = { motion: [0, .08, 1, .84] };

const profile = mkdtempSync(join(tmpdir(), 'kp-img-'));
const port = 9600 + Math.floor(Math.random() * 300);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
await sleep(2200);
const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });

for (const file of readdirSync(dir).filter(f => /\.(jpg|png)$/.test(f))) {
  const name = file.replace(/\.(jpg|png)$/, ''), mime = file.endsWith('.png') ? 'image/png' : 'image/jpeg', b64 = readFileSync(join(dir, file)).toString('base64');
  const [cx, cy, cw, ch] = CROP[name] || [0, 0, 1, 1];
  const expression = `(async () => { const img = new Image(); img.src = 'data:${mime};base64,${b64}'; await img.decode();
    const sw = img.naturalWidth * ${cw}, sh = img.naturalHeight * ${ch}, w = Math.min(${WIDTH[name] || (name.startsWith('obj-') ? 560 : 900)}, sw), h = Math.round(w * sh / sw);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(img, img.naturalWidth * ${cx}, img.naturalHeight * ${cy}, sw, sh, 0, 0, w, h);
    return w + 'x' + h + '|' + c.toDataURL('image/webp', ${name.startsWith('obj-') ? 0.9 : 0.8}); })()`;
  const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  const value = res.result?.result?.value;
  if (!value) { console.error('failed', name, JSON.stringify(res).slice(0, 200)); continue; }
  const [size, data] = value.split('|');
  const out = Buffer.from(data.split(',')[1], 'base64');
  writeFileSync(join(dir, name + '.webp'), out);
  console.log(name + '.webp', size, Math.round(out.length / 1024) + ' KB');
}
proc.kill();
await sleep(300);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
