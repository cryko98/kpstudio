// KP Studio – brand asset generator.
// Run: node scripts/build-brand.mjs
// Every logo file is generated from the geometry below, so the mark is defined in one place.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const C = {
  ink: '#0C2226',
  paper: '#EFF5F2',
  signal: '#2ED3B7', // türkiz – sötét háttéren
  deep: '#0B8A7C',   // türkiz – világos háttéren
  white: '#FFFFFF',
};

// ── Mark geometry (187 × 100 units) ────────────────────────────────────────
const MARK_W = 187;
const K = `<rect width="18" height="100"/><polygon points="68,0 92,0 50,50 92,100 68,100 26,50"/>`;
const P_SOLID = `M112,0H156A31,31 0 0 1 156,62H130V100H112Z`;
const PLAY = `138,14 168,31 138,48`;
const P_CUT = `${P_SOLID} M138,14L168,31L138,48Z`;

/** main = letter colour, accent = play triangle colour (null → knocked out, one-colour logo) */
const mark = (main, accent) =>
  accent
    ? `<g fill="${main}">${K}<path d="${P_SOLID}"/></g><polygon fill="${accent}" points="${PLAY}"/>`
    : `<g fill="${main}">${K}<path fill-rule="evenodd" d="${P_CUT}"/></g>`;

// ── "STUDIO" lettering: monoline, drawn on a 502 × 100 grid ────────────────
const STUDIO_W = 502;
const studio = (color, sw = 8) =>
  `<g fill="none" stroke="${color}" stroke-width="${sw}">` +
  `<path d="M50,27A23,23 0 0 0 27,4A23,23 0 0 0 4,27A23,23 0 0 0 27,50A23,23 0 0 1 50,73A23,23 0 0 1 27,96A23,23 0 0 1 4,73"/>` +
  `<path d="M80,4H144M112,4V100"/>` +
  `<path d="M174,0V64A32,32 0 0 0 238,64V0"/>` +
  `<path d="M274,4H300A46,46 0 0 1 300,96H274Z"/>` +
  `<path d="M378,0V100"/>` +
  `<circle cx="456" cy="50" r="46"/>` +
  `</g>`;

const svg = (w, h, body, title = 'KP Studio') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

// ── Lockups ────────────────────────────────────────────────────────────────
const H_GAP = 53;
const H_W = MARK_W + H_GAP + STUDIO_W;
const horizontal = (main, accent) =>
  svg(H_W, 100, `${mark(main, accent)}<g transform="translate(${MARK_W + H_GAP} 0)">${studio(main)}</g>`);

const S_SCALE = MARK_W / STUDIO_W;
const S_GAP = 24;
const S_H = +(100 + S_GAP + 100 * S_SCALE).toFixed(2);
const stacked = (main, accent) =>
  svg(
    MARK_W,
    S_H,
    `${mark(main, accent)}<g transform="translate(0 ${100 + S_GAP}) scale(${S_SCALE.toFixed(5)})">${studio(main, 13)}</g>`
  );

const markOnly = (main, accent) => svg(MARK_W, 100, mark(main, accent), 'KP');

// ── Icons / social ─────────────────────────────────────────────────────────
const centered = (size, markWidth, main, accent) => {
  const s = markWidth / MARK_W;
  const x = (size - markWidth) / 2;
  const y = (size - 100 * s) / 2;
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(5)})">${mark(main, accent)}</g>`;
};

const appIcon = (size, radius, bg, main, accent, markWidth) =>
  svg(size, size, `<rect width="${size}" height="${size}" rx="${radius}" fill="${bg}"/>${centered(size, markWidth, main, accent)}`, 'KP Studio');

const ogCover = () => {
  const w = 1200, h = 630, lw = 620, s = lw / H_W;
  const x = (w - lw) / 2, y = (h - 100 * s) / 2;
  // faint chevron + play pattern, echoing the two shapes inside the mark
  let pattern = '';
  for (let i = 0; i < 9; i++) {
    const px = 60 + i * 135;
    pattern += i % 2
      ? `<polygon points="${px},520 ${px + 44},545 ${px},570" fill="${C.signal}" opacity="${i === 7 ? 1 : 0.18}"/>`
      : `<polygon points="${px + 30},520 ${px + 44},520 ${px + 19},545 ${px + 44},570 ${px + 30},570 ${px + 5},545" fill="${C.paper}" opacity="0.14"/>`;
  }
  return svg(w, h, `<rect width="${w}" height="${h}" fill="${C.ink}"/>${pattern}<g transform="translate(${x} ${y.toFixed(2)}) scale(${s.toFixed(5)})">${mark(C.paper, C.signal)}<g transform="translate(${MARK_W + H_GAP} 0)">${studio(C.paper)}</g></g>`);
};

// ── Service icons (24 px grid, 1.75 stroke) ────────────────────────────────
const icon = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${body}</svg>\n`;
const icons = {
  web: `<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/><path d="M10.5 12.5 8 15l2.5 2.5M13.5 12.5 16 15l-2.5 2.5"/>`,
  shop: `<path d="M4.5 8h15l-1.2 12H5.7L4.5 8z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/>`,
  video: `<rect x="3" y="5" width="18" height="14"/><path d="M10 9.2v5.6l5-2.8-5-2.8z" fill="currentColor"/>`,
  image: `<rect x="3" y="4" width="18" height="16"/><circle cx="8.5" cy="9" r="1.6"/><path d="m3.5 18 5.5-5.5 3.5 3.5 3-3 5 5"/>`,
  software: `<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><path d="M17.25 14v6.5M14 17.25h6.5"/>`,
};

// ── Write files ────────────────────────────────────────────────────────────
const out = (rel, content) => {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log('wrote', rel);
};

const variants = [
  ['', C.ink, C.deep],            // full colour, for light backgrounds
  ['-light', C.paper, C.signal],    // full colour, for dark backgrounds
  ['-mono-ink', C.ink, null],       // one colour, dark
  ['-mono-white', C.white, null],   // one colour, white
];
for (const [suffix, main, accent] of variants) {
  out(`assets/logo/kp-studio-horizontal${suffix}.svg`, horizontal(main, accent));
  out(`assets/logo/kp-studio-stacked${suffix}.svg`, stacked(main, accent));
  out(`assets/logo/kp-mark${suffix}.svg`, markOnly(main, accent));
}

out('assets/icon/app-icon.svg', appIcon(512, 112, C.ink, C.paper, C.signal, 300));
out('assets/icon/app-icon-signal.svg', appIcon(512, 112, C.signal, C.ink, C.paper, 300));
out('assets/icon/favicon.svg', appIcon(64, 14, C.ink, C.paper, C.signal, 44));
out('assets/social/avatar.svg', appIcon(1024, 0, C.ink, C.paper, C.signal, 560));
out('assets/social/avatar-paper.svg', appIcon(1024, 0, C.paper, C.ink, C.deep, 560));
out('assets/social/og-cover.svg', ogCover());
for (const [name, body] of Object.entries(icons)) out(`assets/icons/${name}.svg`, icon(body));
