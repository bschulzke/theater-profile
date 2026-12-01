// Builds the site-wide social preview image: public/og-image.jpg (1200x630).
//
//   npm run og
//
// Name, tagline, photo and photo credit come from src/data/ (the homepage hero
// photo, i.e. the featured photo of site.headlineCredit.production), so rerun
// this after changing any of them.
//
// Text is converted to SVG paths from the site's own font files (via fontkit),
// so the result never depends on fonts installed on the machine.
//
// Composition: everything that matters (face + text + credit) sits inside the
// central 630x630 square, because some apps crop previews toward a square.

import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import * as fontkit from 'fontkit'
import sharp from 'sharp'
import { site } from '../src/data/site.ts'
import { productions } from '../src/data/productions.ts'

const require = createRequire(import.meta.url)
const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'public', 'og-image.jpg')

const W = 1200
const H = 630
const SQUARE = { left: (W - H) / 2, right: (W + H) / 2 } // 285..915

// Site palette (src/styles/main.css). The background isn't fixed: it's sampled
// from the photo's own backdrop (see sampleBackdrop) so the photo's edges blend
// in. The homepage hero uses the same value, --hero-bg.
const STAGE_INK = '#f2ede6'
const STAGE_MUTED = '#b5ada2'

// --- Photo placement -----------------------------------------------------------
// Tuned for hamlet/disgusted: in the source, the face (ear to beard edge) spans
// roughly 31%–61% of the width and the hair reaches the top edge. The photo is
// scaled so the face fits in the left part of the central square, pinned to the
// top, and its right and bottom edges fade out (alpha mask) into the background.
const PHOTO = {
  height: 567, // rendered height (width follows the source aspect)
  faceLeft: 0.3125, // face's left edge as a fraction of the source width
  faceRight: 0.62, // face/beard's right edge, as a fraction of the source width
  faceBottom: 0.86, // bottom of the beard, as a fraction of the source height
  faceLeftAt: SQUARE.left + 12, // where that edge lands on the canvas
  fadeWidth: 150, // px over which the right edge fades out
}

// --- Text column ---------------------------------------------------------------
const TEXT = {
  left: 618,
  right: SQUARE.right - 12,
  centerY: 300, // vertical center of the name + tagline block
}

const FONTS = {
  display:
    require.resolve('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2'),
  sans: require.resolve('@fontsource/source-sans-3/files/source-sans-3-latin-600-normal.woff2'),
}

/** Convert a line of text to an SVG path `d`, left-aligned at (x, baseline). */
function textPath(font, text, size, x, baseline, tracking = 0) {
  const scale = size / font.unitsPerEm
  const run = font.layout(text)
  let pen = x
  const parts = []
  run.glyphs.forEach((glyph, i) => {
    const d = glyph.path.transform(scale, 0, 0, -scale, pen, baseline).toSVG()
    if (d) parts.push(d)
    pen += run.positions[i].xAdvance * scale + (i < run.glyphs.length - 1 ? tracking * size : 0)
  })
  return { d: parts.join(' ').replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(2)), width: pen - x }
}

const measure = (font, text, size, tracking = 0) => textPath(font, text, size, 0, 0, tracking).width

/** Largest size <= max at which the text fits `width`. */
function fitSize(font, text, max, width, tracking = 0) {
  return Math.min(max, Math.floor((max * width) / measure(font, text, max, tracking)))
}

/**
 * Average colour of the photo's backdrop: a thin strip down its right edge,
 * which is plain black stage in the hero photo. Returns '#rrggbb'.
 */
async function sampleBackdrop(input) {
  const { data, info } = await sharp(input)
    .resize({ width: 400 })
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

function idFor(file) {
  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  const base = path.parse(file).name
  const sep = base.indexOf('_')
  return sep < 0 ? `${slug(base)}/main` : `${slug(base.slice(0, sep))}/${slug(base.slice(sep + 1))}`
}

async function main() {
  // Hero photo + credit from the data files.
  const production = productions.find((p) => p.slug === site.headlineCredit.production)
  const hero = production?.photos.find((p) => p.featured) ?? production?.photos[0]
  if (!hero) throw new Error('No hero photo found in src/data/productions.ts')
  const originals = path.join(ROOT, 'photos-originals')
  const file = (await readdir(originals)).find((f) => idFor(f) === hero.src)
  if (!file) throw new Error(`Original for "${hero.src}" not found in photos-originals/`)

  // Photo layer.
  const src = sharp(path.join(originals, file)).rotate()
  const meta = await src.metadata()
  const photoW = Math.round((meta.width / meta.height) * PHOTO.height)
  const photoX = Math.round(PHOTO.faceLeftAt - PHOTO.faceLeft * photoW)
  const photo = await src.resize({ height: PHOTO.height }).toBuffer()
  const STAGE = await sampleBackdrop(photo)
  // Crop to the part that lands on the canvas.
  const visibleLeft = Math.max(0, -photoX)
  const visibleW = Math.min(photoW - visibleLeft, W - Math.max(0, photoX))
  // Alpha mask: opaque over the face, fading out along the right edge (toward
  // the text) and the bottom edge. Coordinates are local to the cropped photo.
  const fadeRightFrom = Math.round(photoX + PHOTO.faceRight * photoW) - Math.max(0, photoX)
  const fadeBottomFrom = Math.round(PHOTO.faceBottom * PHOTO.height)
  const mask = `
<svg xmlns="http://www.w3.org/2000/svg" width="${visibleW}" height="${PHOTO.height}">
  <defs>
    <linearGradient id="r" gradientUnits="userSpaceOnUse" x1="${fadeRightFrom}" x2="${fadeRightFrom + PHOTO.fadeWidth}" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="b" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${fadeBottomFrom}" y2="${PHOTO.height}">
      <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
    </linearGradient>
    <mask id="m"><rect width="100%" height="100%" fill="url(#b)"/></mask>
  </defs>
  <rect width="100%" height="100%" fill="url(#r)" mask="url(#m)"/>
</svg>`
  const photoCrop = await sharp(
    await sharp(photo)
      .extract({ left: visibleLeft, top: 0, width: visibleW, height: PHOTO.height })
      .ensureAlpha()
      .png()
      .toBuffer(),
  )
    .composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
    .png()
    .toBuffer()

  // Text. The column is narrow (it has to stay inside the central square), so
  // the name and tagline each break onto two lines when that lets them be
  // noticeably larger than a single line would allow.
  const display = fontkit.openSync(FONTS.display)
  const sans = fontkit.openSync(FONTS.sans)
  const colW = TEXT.right - TEXT.left
  const TRACK = 0.16 // matches .tagline letter-spacing on the homepage

  function fitLines(font, candidates, max, tracking = 0) {
    // candidates: alternative line splits, best (fewest lines) first.
    const sized = candidates.map((lines) => ({
      lines,
      size: Math.min(...lines.map((l) => fitSize(font, l, max, colW, tracking))),
    }))
    return sized.reduce((best, c) => (c.size > best.size * 1.2 ? c : best))
  }

  const nameWords = site.name.split(' ')
  const nameFit = fitLines(display, [[site.name], [nameWords[0], nameWords.slice(1).join(' ')]], 88)
  const taglineUpper = site.tagline.toUpperCase()
  const tagFit = fitLines(sans, [[taglineUpper], taglineUpper.split(' · ')], 20, TRACK)

  const nameCap = display.capHeight * (nameFit.size / display.unitsPerEm)
  const nameLead = nameFit.size * 0.95
  const tagCap = sans.capHeight * (tagFit.size / sans.unitsPerEm)
  const tagLead = tagFit.size * 1.6
  const gap = Math.round(nameFit.size * 0.42)
  const blockH =
    nameCap +
    nameLead * (nameFit.lines.length - 1) +
    gap +
    tagCap +
    tagLead * (tagFit.lines.length - 1)
  const top = TEXT.centerY - blockH / 2

  const lines = []
  nameFit.lines.forEach((text, i) =>
    lines.push(
      textPath(display, text, nameFit.size, TEXT.left, Math.round(top + nameCap + i * nameLead)),
    ),
  )
  const tagTop = top + nameCap + nameLead * (nameFit.lines.length - 1) + gap
  tagFit.lines.forEach((text, i) =>
    lines.push({
      ...textPath(
        sans,
        text,
        tagFit.size,
        TEXT.left,
        Math.round(tagTop + tagCap + i * tagLead),
        TRACK,
      ),
      small: true,
    }),
  )
  const name = {
    d: lines
      .filter((l) => !l.small)
      .map((l) => l.d)
      .join(' '),
  }
  const tag = {
    d: lines
      .filter((l) => l.small)
      .map((l) => l.d)
      .join(' '),
  }

  const creditText = `Photo: ${hero.credit}`
  const credit = textPath(sans, creditText, 13, SQUARE.left + 12, H - 22, 0.02)

  // Text and credit (the photo's edges are already faded by its alpha mask).
  const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <path fill="${STAGE_INK}" d="${name.d}"/>
  <path fill="${STAGE_INK}" d="${tag.d}"/>
  <path fill="${STAGE_MUTED}" fill-opacity="0.85" d="${credit.d}"/>
</svg>`

  const jpg = await sharp({ create: { width: W, height: H, channels: 3, background: STAGE } })
    .composite([
      { input: photoCrop, left: Math.max(0, photoX), top: 0 },
      { input: Buffer.from(overlay), left: 0, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true, progressive: true })
    .toBuffer()
  await writeFile(OUT, jpg)

  const widest = Math.max(...lines.map((l) => TEXT.left + l.width))
  if (widest > SQUARE.right) console.warn(`⚠ text extends past the central square (x=${widest})`)
  console.log(
    `✓ public/og-image.jpg (${W}x${H}, ${(jpg.length / 1024).toFixed(0)} KB) — ` +
      `name ${nameFit.size}px × ${nameFit.lines.length} line(s), ` +
      `tagline ${tagFit.size}px × ${tagFit.lines.length} line(s), ` +
      `background ${STAGE} (keep --hero-bg in src/styles/main.css in sync)`,
  )
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exit(1)
})
