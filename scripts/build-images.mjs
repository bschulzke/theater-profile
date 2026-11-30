// Generates web-ready photos from photos-originals/ into src/assets/photos/.
//
//   npm run images            # process new/changed originals only
//   npm run images -- --force # regenerate everything
//
// Naming: an original called `<show>_<name>.<ext>` (e.g. `hamlet_standing.JPEG`)
// becomes the photo id `<show>/<name-with-dashes>` (e.g. `hamlet/standing`).
// A name without an underscore (e.g. `headshot.jpg`) becomes `<name>/main`.
// Use that id as `src` in src/data/productions.ts.
//
// For each original this writes, per size in SIZES (long edge, px):
//   <name>-<size>.webp and <name>-<size>.jpg
// plus <name>-og.jpg (1200x630 crop for social sharing previews),
// and records every photo's dimensions in src/assets/photos/manifest.json.
//
// All metadata (EXIF, including any GPS location) is stripped from outputs.

import { readdir, mkdir, stat, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC_DIR = path.join(ROOT, 'photos-originals')
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'photos')
const MANIFEST = path.join(OUT_DIR, 'manifest.json')
const SIZES = [800, 1200, 2000]
const OG = { width: 1200, height: 630 }
const force = process.argv.includes('--force')

const isImage = (f) => /\.(jpe?g|png|tiff?|webp|heic)$/i.test(f)

function idFor(file) {
  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  const base = path.parse(file).name
  const sep = base.indexOf('_')
  // A single-word name (e.g. headshot.jpg) becomes `<name>/main`.
  if (sep < 0) return { show: slug(base), name: 'main', id: `${slug(base)}/main` }
  if (sep === 0) throw new Error(`"${file}": name must not start with "_"`)
  const show = slug(base.slice(0, sep))
  const name = slug(base.slice(sep + 1))
  return { show, name, id: `${show}/${name}` }
}

async function mtime(p) {
  try {
    return (await stat(p)).mtimeMs
  } catch {
    return 0
  }
}

async function main() {
  if (!existsSync(SRC_DIR)) {
    console.log('No photos-originals/ directory; nothing to do.')
    return
  }
  const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {}
  const files = (await readdir(SRC_DIR)).filter(isImage).sort()
  let built = 0

  for (const file of files) {
    const { show, name, id } = idFor(file)
    const srcPath = path.join(SRC_DIR, file)
    const outDir = path.join(OUT_DIR, show)
    await mkdir(outDir, { recursive: true })

    const ogPath = path.join(outDir, `${name}-og.jpg`)
    const upToDate = !force && manifest[id] && (await mtime(ogPath)) >= (await mtime(srcPath))
    if (upToDate) continue

    // .rotate() applies EXIF orientation before metadata is stripped.
    const base = sharp(srcPath).rotate()
    const meta = await base.metadata()
    const portrait = (meta.orientation ?? 1) >= 5
    const width = portrait ? meta.height : meta.width
    const height = portrait ? meta.width : meta.height

    const sizes = []
    for (const size of SIZES) {
      const resized = base
        .clone()
        .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
      const webp = path.join(outDir, `${name}-${size}.webp`)
      const jpg = path.join(outDir, `${name}-${size}.jpg`)
      const info = await resized.clone().webp({ quality: 80 }).toFile(webp)
      await resized.clone().jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(jpg)
      sizes.push({ size, width: info.width, height: info.height })
    }
    await base
      .clone()
      .resize({ ...OG, fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(ogPath)

    manifest[id] = { width, height, sizes }
    built++
    console.log(`✓ ${file} → ${id}`)
  }

  // Drop manifest entries whose original no longer exists.
  const ids = new Set(files.map((f) => idFor(f).id))
  for (const id of Object.keys(manifest)) if (!ids.has(id)) delete manifest[id]

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')
  console.log(`${built} photo(s) built, ${files.length - built} up to date.`)
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exit(1)
})
