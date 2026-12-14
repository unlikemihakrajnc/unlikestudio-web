/**
 * Generates small WebP variants of the project images (covers + gallery photos) so the pages serve
 * images at the size they are shown, instead of the full-resolution originals.
 *
 *   public/images/foo.jpg  ->  public/images/opt/foo-480.webp, foo-800.webp, foo-1200.webp
 *
 * - Reads every `cover:`, `coverWide:` and gallery `src:` from src/content/projects/*.md.
 * - Never upscales (a width larger than the original is skipped) and skips variants that already exist,
 *   so it is cheap to run on every `npm run dev` / `npm run build` (wired as predev/prebuild).
 * - The templates pick the variants up through src/utils/responsive.ts; when a variant is missing they fall
 *   back to the original file, so nothing breaks if this script has not run.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const WIDTHS = [480, 800, 1200];
const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const outDir = path.join(pub, 'images', 'opt');
fs.mkdirSync(outDir, { recursive: true });

const srcs = new Set();
for (const f of fs.readdirSync(path.join(root, 'src/content/projects'))) {
  if (!f.endsWith('.md')) continue;
  const md = fs.readFileSync(path.join(root, 'src/content/projects', f), 'utf8');
  for (const m of md.matchAll(/^\s*(?:cover|coverWide|-?\s*src):\s*"(\/images\/[^"]+)"/gm)) srcs.add(m[1]);
}

let made = 0;
for (const src of srcs) {
  const file = path.join(pub, decodeURIComponent(src));
  if (!fs.existsSync(file)) {
    console.warn(`[optimize-images] missing: ${src}`);
    continue;
  }
  const base = path.parse(file).name;
  const { width } = await sharp(file).metadata();
  for (const w of WIDTHS) {
    if (w > width) continue;
    const out = path.join(outDir, `${base}-${w}.webp`);
    if (fs.existsSync(out)) continue;
    await sharp(file).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(out);
    made++;
  }
}
console.log(`[optimize-images] ${srcs.size} images checked, ${made} variants created.`);
