import { site } from '@/data/site'
import type { Photo } from '@/data/types'

/** The headshot, or undefined if it has no photo or no credit yet. */
export const headshot: Photo | undefined =
  site.headshot && site.headshotCredit
    ? {
        src: site.headshot,
        alt: `Headshot of ${site.name}`,
        credit: site.headshotCredit,
        focus: '50% 25%',
      }
    : undefined
