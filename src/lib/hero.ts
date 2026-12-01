import { site } from '@/data/site'
import { productions } from '@/data/productions'
import type { Production } from '@/data/types'
import { resolvePhoto } from './photos'

/** A production's lead photo: the featured one, else the first. */
export function heroPhotoOf(production: Production) {
  return production.photos.find((p) => p.featured) ?? production.photos[0]
}

/**
 * Inline style that sets a hero's background (`--hero-bg`) to its photo's
 * backdrop colour (sampled by `npm run images`), so the photo's faded edges
 * blend in with no seam.
 */
export function heroBackdropStyle(photoId: string | undefined) {
  return photoId ? { '--hero-bg': resolvePhoto(photoId).backdrop } : undefined
}

/** The production in the homepage hero (the strongest credit). */
export const homeProduction = productions.find((p) => p.slug === site.headlineCredit.production)!

/** The homepage hero photo. */
export const homeHeroPhoto = heroPhotoOf(homeProduction)!
