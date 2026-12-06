// KP Studio – PNG export of the SVG assets using headless Chrome.
// Run: node scripts/export-png.mjs        (set CHROME=<path to chrome.exe> if it is installed elsewhere)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = mkdtempSync(join(tmpdir(), 'kp-png-'));
mkdirSync(join(root, 'assets/png'), { recursive: true });

// [source svg, output name, output width in px]
const jobs = [
  ['logo/kp-studio-horizontal.svg', 'kp-studio-horizontal', 2000],
  ['logo/kp-studio-horizontal-light.svg', 'kp-studio-horizontal-light', 2000],
  ['logo/kp-studio-horizontal-mono-ink.svg', 'kp-studio-horizontal-mono-ink', 2000],
  ['logo/kp-studio-horizontal-mono-white.svg', 'kp-studio-horizontal-mono-white', 2000],
  ['logo/kp-studio-stacked.svg', 'kp-studio-stacked', 1000],
  ['logo/kp-studio-stacked-light.svg', 'kp-studio-stacked-light', 1000],
  ['logo/kp-mark.svg', 'kp-mark', 1000],
  ['logo/kp-mark-light.svg', 'kp-mark-light', 1000],
  ['icon/app-icon.svg', 'app-icon-512', 512],
  ['icon/app-icon.svg', 'app-icon-192', 192],
  ['social/avatar.svg', 'apple-touch-icon-180', 180],
  ['icon/favicon.svg', 'favicon-32', 32],
  ['social/avatar.svg', 'avatar-1024', 1024],
  ['social/avatar-paper.svg', 'avatar-paper-1024', 1024],
  ['social/og-cover.svg', 'og-cover-1200x630', 1200],
];

for (const [src, name, width] of jobs) {
  const file = join(root, 'assets', src);
  const [, , , vw, vh] = readFileSync(file, 'utf8').match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
  const height = Math.round((width * vh) / vw);
  const page = join(tmp, `${name}.html`);
  writeFileSync(page, `<!doctype html><html><body style="margin:0;background:transparent;overflow:hidden"><img src="${pathToFileURL(file)}" style="display:block;width:${width}px;height:${height}px"></body></html>`);
  const out = join(root, 'assets/png', `${name}.png`);
  execFileSync(chrome, [
    '--headless=new', `--user-data-dir=${join(tmp, 'profile')}`, '--force-device-scale-factor=1', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
    `--window-size=${width},${height}`, `--screenshot=${out}`, pathToFileURL(page).href,
  ], { stdio: 'ignore' });
  const png = readFileSync(out);
  console.log(`${name}.png`, png.readUInt32BE(16), '×', png.readUInt32BE(20));
}
rmSync(tmp, { recursive: true, force: true });
