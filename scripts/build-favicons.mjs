// Renders public/favicon.svg into the raster icons browsers and iOS expect.
//
//   npm run favicons
//
// Writes:
//   public/favicon.ico          32x32 (PNG stored inside an ICO container)
//   public/apple-touch-icon.png 180x180, square corners (iOS applies its own rounding)
//
// The SVG's "B" is a path traced from Cormorant Garamond 700, so no font is
// needed to render it.

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const PUBLIC = path.resolve(import.meta.dirname, '..', 'public')
const svg = await readFile(path.join(PUBLIC, 'favicon.svg'), 'utf8')

const render = (source, size) =>
  sharp(Buffer.from(source), { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer()

/** Wrap one PNG in an ICO container (supported by every browser since IE Vista era). */
function ico(png, size) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(1, 4) // image count
  const entry = Buffer.alloc(16)
  entry.writeUInt8(size >= 256 ? 0 : size, 0) // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1) // height
  entry.writeUInt8(0, 2) // palette colors
  entry.writeUInt8(0, 3) // reserved
  entry.writeUInt16LE(1, 4) // color planes
  entry.writeUInt16LE(32, 6) // bits per pixel
  entry.writeUInt32LE(png.length, 8) // image size
  entry.writeUInt32LE(header.length + entry.length, 12) // image offset
  return Buffer.concat([header, entry, png])
}

await writeFile(path.join(PUBLIC, 'favicon.ico'), ico(await render(svg, 32), 32))

// Full-bleed square for iOS: drop the rounded corners.
const square = svg.replace(/\s+rx="[^"]*"/, '')
await writeFile(path.join(PUBLIC, 'apple-touch-icon.png'), await render(square, 180))

console.log('✓ favicon.ico (32px), apple-touch-icon.png (180px)')
