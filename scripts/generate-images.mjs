// Generates the site's imagery with fal.ai. Needs the FAL_KEY environment variable.
// Run: node scripts/generate-images.mjs            (all missing images)
//      node scripts/generate-images.mjs hero bruma (only the named ones, overwriting)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'assets/gen');
const key = process.env.FAL_KEY;
if (!key) { console.error('FAL_KEY is not set'); process.exit(1); }

const LOOK = 'premium editorial art direction, soft studio lighting, clean composition, no text, no watermark, no logos';
// name: [model, request body]
const ULTRA = 'fal-ai/flux-pro/v1.1-ultra', PRO = 'fal-ai/flux-pro/v1.1';
const JOBS = {
  // brand visuals (dark teal #0C2226 with bright turquoise #2ED3B7 accents)
  hero: [ULTRA, { aspect_ratio: '4:3', prompt: `A large glossy translucent turquoise glass play-button triangle with softly rounded corners floating at the centre, surrounded by smaller floating glass shapes: an angle bracket, a rounded browser window frame, a small cube and a sphere, all in turquoise and deep teal glass with subtle refractions and soft glow, on a very dark teal background, cinematic 3D render, shallow depth of field, ${LOOK}` }],
  motion: [ULTRA, { aspect_ratio: '21:9', prompt: `Abstract flowing ribbons of turquoise and teal glass light sweeping across a very dark teal background, long exposure motion trails, elegant, minimal, lots of empty dark space on the left, cinematic 3D render, ${LOOK}` }],
  quote: [ULTRA, { aspect_ratio: '16:9', prompt: `Very dark teal background with a soft turquoise glowing horizon arc at the bottom right and a few tiny floating glass particles, minimal, calm, mostly empty dark space, cinematic 3D render, ${LOOK}` }],
  apps: [ULTRA, { aspect_ratio: '4:3', prompt: `Isometric 3D render of floating user interface panels made of frosted glass: a dashboard with bar chart, a table list, a small calendar and a box icon for inventory, turquoise and deep teal colour palette with white accents, dark teal background, soft glow, ${LOOK}` }],
  // fictional client sites shown inside the demos
  tecton: [PRO, { image_size: { width: 1280, height: 960 }, prompt: `Architectural photograph of a freshly renovated modern family house with a new dark roof, white plaster walls, wooden details and large windows, neat garden, warm late afternoon light, blue sky, photorealistic, ${LOOK}` }],
  bruma: [PRO, { image_size: { width: 1280, height: 960 }, prompt: `Product photograph of a matte dark brown coffee bag with a plain cream label next to a ceramic cup of fresh espresso and scattered roasted coffee beans on a warm beige stone surface, warm morning light, soft shadows, photorealistic, ${LOOK}` }],
  plant1: [PRO, { image_size: { width: 1024, height: 1024 }, prompt: `Product photograph of a healthy monstera deliciosa plant in a terracotta pot, centred, on a soft pale sage green seamless studio background, photorealistic, ${LOOK}` }],
  plant2: [PRO, { image_size: { width: 1024, height: 1024 }, prompt: `Product photograph of a fiddle leaf fig plant in a terracotta pot, centred, on a soft warm beige seamless studio background, photorealistic, ${LOOK}` }],
  plant3: [PRO, { image_size: { width: 1024, height: 1024 }, prompt: `Product photograph of an aloe vera plant in a terracotta pot, centred, on a soft pale grey-green seamless studio background, photorealistic, ${LOOK}` }],
  verde: [PRO, { image_size: { width: 1280, height: 960 }, prompt: `Interior photograph of a bright cosy living room corner filled with healthy green houseplants in terracotta and ceramic pots on wooden shelves and the floor, soft daylight from a window, photorealistic, ${LOOK}` }],
  zestra: [PRO, { image_size: { width: 1024, height: 1280 }, prompt: `Product photograph of a single plain bright yellow aluminium drink can with water droplets, standing next to fresh lemon slices and mint leaves, on a vivid yellow seamless studio background, hard sunny light, crisp shadows, photorealistic, the can has no label and no text, ${LOOK}` }],
};

const wanted = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const todo = Object.entries(JOBS).filter(([name]) => wanted.length ? wanted.includes(name) : !existsSync(join(outDir, name + '.jpg')));

async function run([name, [model, body]]) {
  const res = await fetch('https://fal.run/' + model, {
    method: 'POST', headers: { Authorization: 'Key ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, num_images: 1, output_format: 'jpeg', safety_tolerance: '2' }),
  });
  if (!res.ok) throw new Error(`${name}: ${res.status} ${(await res.text()).slice(0, 300)}`);
  const url = (await res.json()).images?.[0]?.url;
  if (!url) throw new Error(`${name}: no image in response`);
  const img = Buffer.from(await (await fetch(url)).arrayBuffer());
  writeFileSync(join(outDir, name + '.jpg'), img);
  console.log('saved', name, Math.round(img.length / 1024) + ' KB');
}
const results = await Promise.allSettled(todo.map(run));
results.filter(r => r.status === 'rejected').forEach(r => console.error('FAILED', r.reason.message));
process.exit(results.some(r => r.status === 'rejected') ? 1 : 0);
