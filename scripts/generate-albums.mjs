// Turns the folders in assets/albums into portfolio albums.
//
//   assets/albums/<category>/<Album-Name>/<photos>     e.g. weddings/Amal-&-Maher/
//   assets/albums/<Album-Name>/<photos>                album without a category
//
// For every photo it writes a web-ready copy to assets/.albums (git-ignored):
// rotated the right way up (camera EXIF), max 2400 px, sRGB JPEG, clean file
// names. Then it writes app/data/albums.generated.js, which the site imports.
//
// It never fails the build because of a bad file: unreadable photos are
// skipped with a warning in the build log.
//
// Runs automatically before `npm run dev` and `npm run build` (also on Vercel).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets/albums");
const OUT = path.join(ROOT, "assets/.albums");
const DATA = path.join(ROOT, "app/data/albums.generated.js");
const MANIFEST = path.join(OUT, "manifest.json");

const MAX_SIZE = 2400;
const QUALITY = 84;
const IMAGE = /\.(jpe?g|png|webp|avif|tiff?|heic|heif)$/i;
// Categories listed here come first on the portfolio page, in this order.
const CATEGORY_ORDER = ["weddings", "portraits", "events", "fashion", "commercial"];

const natural = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const warnings = [];
const warn = (msg) => {
  warnings.push(msg);
  console.warn(`[albums] ⚠ ${msg}`);
};

const list = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).filter((d) => !d.name.startsWith(".") && !d.name.startsWith("_"))
    : [];
const subfolders = (dir) => list(dir).filter((d) => d.isDirectory()).map((d) => d.name).sort(natural.compare);
const photosIn = (dir) => list(dir).filter((d) => d.isFile() && IMAGE.test(d.name)).map((d) => d.name).sort(natural.compare);

// "02_Amal-&-Maher" -> "Amal & Maher" (an optional leading number only sets the order)
const titleFrom = (folder) =>
  folder
    .replace(/^\d+[\s._-]+(?=\D)/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const slugFrom = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// ---- 1. Find albums -------------------------------------------------------
const found = [];
for (const top of subfolders(SRC)) {
  const topDir = path.join(SRC, top);
  // A folder with photos directly inside is an album without a category…
  if (photosIn(topDir).length) found.push({ dir: topDir, folder: top, category: null });
  // …and its sub-folders are albums in the category named after it.
  for (const sub of subfolders(topDir)) {
    found.push({ dir: path.join(topDir, sub), folder: sub, category: top.toLowerCase() });
  }
}

const rank = (c) => (c === null ? 999 : CATEGORY_ORDER.indexOf(c) + 1 || 99);
found.sort((a, b) => rank(a.category) - rank(b.category) || natural.compare(a.category ?? "", b.category ?? "") || natural.compare(a.folder, b.folder));

// ---- 2. Make web-ready copies ---------------------------------------------
fs.mkdirSync(OUT, { recursive: true });
let manifest = {};
try {
  manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
} catch {}
const nextManifest = {};

async function prepare(src, dest) {
  const stat = fs.statSync(src);
  const key = `${stat.size}:${stat.mtimeMs}:${MAX_SIZE}:${QUALITY}`;
  const rel = path.relative(OUT, dest);
  if (manifest[rel] === key && fs.existsSync(dest)) {
    nextManifest[rel] = key;
    return true;
  }
  try {
    await sharp(src, { failOn: "none" })
      .rotate() // apply camera orientation
      .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true })
      .toColorspace("srgb")
      .flatten({ background: "#ffffff" }) // transparent PNGs
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(dest);
    nextManifest[rel] = key;
    return true;
  } catch (err) {
    const heic = /\.hei[cf]$/i.test(src);
    warn(
      `Skipped "${path.relative(ROOT, src)}": ${
        heic ? "HEIC photos are not supported, please export it as JPG" : err.message.split("\n")[0]
      }`
    );
    return false;
  }
}

// Small worker pool so big albums do not take forever.
async function pool(tasks, size = 4) {
  const results = new Array(tasks.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, tasks.length) }, async () => {
      while (i < tasks.length) {
        const n = i++;
        results[n] = await tasks[n]();
      }
    })
  );
  return results;
}

const albums = [];
const slugs = new Set();
let photoCount = 0;

for (const { dir, folder, category } of found) {
  const files = photosIn(dir);
  if (!files.length) {
    warn(`"${path.relative(ROOT, dir)}" has no photos, skipped`);
    continue;
  }
  const title = titleFrom(folder) || folder;
  let slug = slugFrom(title) || "album";
  while (slugs.has(slug)) slug += "-2";
  slugs.add(slug);

  const outDir = path.join(OUT, slug);
  fs.mkdirSync(outDir, { recursive: true });

  const coverFile = files.find((f) => /^cover\./i.test(f));
  const galleryFiles = files.filter((f) => f !== coverFile);
  const jobs = galleryFiles.map((f, n) => ({ src: path.join(dir, f), name: `${String(n + 1).padStart(3, "0")}.jpg` }));
  if (coverFile) jobs.push({ src: path.join(dir, coverFile), name: "cover.jpg" });

  const ok = await pool(jobs.map((j) => () => prepare(j.src, path.join(outDir, j.name))));
  const ready = jobs.filter((_, n) => ok[n]);
  const images = ready.filter((j) => j.name !== "cover.jpg").map((j) => `${slug}/${j.name}`);
  if (!images.length) {
    warn(`"${title}" has no usable photos, skipped`);
    continue;
  }
  const cover = ready.some((j) => j.name === "cover.jpg") ? `${slug}/cover.jpg` : images[0];

  // Remove leftovers from photos that were deleted or renamed.
  const keep = new Set(ready.map((j) => j.name));
  for (const f of fs.readdirSync(outDir)) if (!keep.has(f)) fs.rmSync(path.join(outDir, f));

  photoCount += images.length;
  albums.push({ slug, title, category, cover, images });
}

// Remove albums whose folder no longer exists.
for (const d of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (d.isDirectory() && !slugs.has(d.name)) fs.rmSync(path.join(OUT, d.name), { recursive: true });
}
fs.writeFileSync(MANIFEST, JSON.stringify(nextManifest, null, 0));

// ---- 3. Write the data module ---------------------------------------------
const ids = new Map();
const id = (file) => {
  if (!ids.has(file)) ids.set(file, `p${ids.size}`);
  return ids.get(file);
};
const rows = albums.map(
  (a) =>
    `  { slug: ${JSON.stringify(a.slug)}, title: ${JSON.stringify(a.title)}, category: ${JSON.stringify(a.category)}, cover: ${id(a.cover)}, images: [${a.images.map(id).join(", ")}] },`
);
const imports = [...ids].map(([file, v]) => `import ${v} from ${JSON.stringify(`@/assets/.albums/${file}`)};`);

fs.writeFileSync(
  DATA,
  `// AUTO-GENERATED by scripts/generate-albums.mjs. Do not edit; add folders to assets/albums instead.
${imports.join("\n")}

const albums = [
${rows.join("\n")}
];

export default albums;
`
);

console.log(
  `[albums] ${albums.length} album${albums.length === 1 ? "" : "s"}, ${photoCount} photos ready` +
    (warnings.length ? ` (${warnings.length} warning${warnings.length === 1 ? "" : "s"} above)` : "")
);
for (const a of albums) console.log(`[albums]   • ${a.title}  (${a.category ?? "no category"}, ${a.images.length} photos) -> /portfolio/${a.slug}`);
