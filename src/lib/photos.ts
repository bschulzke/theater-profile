import manifest from '@/assets/photos/manifest.json'

interface ManifestEntry {
  width: number
  height: number
  /** Average colour down the photo's right edge, '#rrggbb'. */
  backdrop: string
  sizes: { size: number; width: number; height: number }[]
}

const files = import.meta.glob<string>('@/assets/photos/**/*.{webp,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function url(id: string, suffix: string) {
  const key = `/src/assets/photos/${id}-${suffix}`
  const found = files[key]
  if (!found) throw new Error(`Missing image ${key}. Run \`npm run images\`.`)
  return found
}

export interface ResolvedPhoto {
  width: number
  height: number
  webpSrcset: string
  jpgSrcset: string
  /** Mid-size JPEG for the <img> fallback src. */
  fallback: string
  /** Largest available WebP (lightbox). */
  large: string
  /** Largest available JPEG (downloads). */
  largeJpg: string
  /** Colour of the photo's backdrop at its right edge (hero backgrounds). */
  backdrop: string
}

export function resolvePhoto(id: string): ResolvedPhoto {
  const entry = (manifest as Record<string, ManifestEntry>)[id]
  if (!entry) throw new Error(`Unknown photo "${id}". Check src/data and run \`npm run images\`.`)
  const set = (ext: string) =>
    entry.sizes.map((s) => `${url(id, `${s.size}.${ext}`)} ${s.width}w`).join(', ')
  const sizes = entry.sizes.map((s) => s.size)
  const mid = sizes.find((s) => s >= 1200) ?? sizes[sizes.length - 1]!
  const max = sizes[sizes.length - 1]!
  return {
    width: entry.width,
    height: entry.height,
    webpSrcset: set('webp'),
    jpgSrcset: set('jpg'),
    fallback: url(id, `${mid}.jpg`),
    large: url(id, `${max}.webp`),
    largeJpg: url(id, `${max}.jpg`),
    backdrop: entry.backdrop,
  }
}
