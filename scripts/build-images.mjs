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
// and records every photo's dimensions in src/assets/photos/manifest.json,
// plus its `backdrop`: the average colour of a thin strip down its right edge.
// Hero photos sit on that colour and fade into it, so no seam shows where the
// photo ends (see the homepage and production page heroes, and `npm run og`).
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

/** Average colour of the right-edge strip (2% of the width), as '#rrggbb'. */
async function sampleBackdrop(input) {
  const { data, info } = await sharp(input)
    .resize({ width: 400 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const strip = Math.max(2, Math.round(info.width * 0.02))
  const sum = [0, 0, 0]
  let n = 0
  for (let y = 0; y < info.height; y++) {
    for (let x = info.width - strip; x < info.width; x++) {
      const i = (y * info.width + x) * info.channels
      for (let c = 0; c < 3; c++) sum[c] += data[i + c]
      n++
    }
  }
  return '#' + sum.map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('')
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

    // Up to date if the last file written for this photo is newer than the original.
    const lastOut = path.join(outDir, `${name}-${SIZES[SIZES.length - 1]}.jpg`)
    const upToDate = !force && manifest[id] && (await mtime(lastOut)) >= (await mtime(srcPath))
    if (upToDate) {
      // Entries made before `backdrop` existed: fill it in from the web version.
      manifest[id].backdrop ??= await sampleBackdrop(lastOut)
      continue
    }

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

    const backdrop = await sampleBackdrop(await base.clone().toBuffer())
    manifest[id] = { width, height, backdrop, sizes }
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
