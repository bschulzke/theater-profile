// Shapes for the content in src/data/. You shouldn't normally need to edit this file.

export interface Photo {
  /** Photo id from `npm run images`: `<show>/<name>`, e.g. 'hamlet/standing'. */
  src: string
  /** Describes the image for screen readers. Say who is doing what. Required. */
  alt: string
  /** Shown under the photo in the lightbox. Optional. */
  caption?: string
  /** Photographer credit. Required: a photo is never shown without one. */
  credit: string
  /** Featured photos are used for production cards and the homepage. */
  featured?: boolean
  /** Where to center the image when it's cropped, as CSS object-position. Default 'center'. */
  focus?: string
}

export type PressKind = 'review' | 'preview' | 'award'

export interface PressItem {
  id: string
  kind: PressKind
  publication: string
  /** Critic / writer. Omit for polls and awards. */
  critic?: string
  /** ISO date, e.g. '2025-10-22'; '2025-10' or '2025' if the exact day isn't known. */
  date: string
  url?: string
  /** Production slug (from productions.ts) this item is about. */
  production?: string
  /** Short factual label used where the item is listed, e.g. "Review of Hamlet". */
  label: string
  /** Extra line under the label, e.g. a poll placement. */
  detail?: string
  /**
   * Leave false until the item has been checked against the source.
   * Unverified items are never shown on the site.
   */
  verified: boolean
  quotes: PressQuote[]
}

export interface PressQuote {
  /**
   * VERBATIM wording from the source. Never edit, trim or "tidy" it.
   * Mark any omitted text with … and never join separate sentences.
   */
  text: string
  /**
   * Who the praise is about:
   *  - 'ben': about Ben alone
   *  - 'shared': about Ben together with others (describe them in `about`)
   *  - 'production': about the show as a whole
   */
  about: 'ben' | 'shared' | 'production'
  /** Shown before the credit. Required for 'shared' quotes, e.g. "On the three leads". */
  context?: string
  /** Where to use it. A quote with no placement only appears on the Press page. */
  placement?: ('home' | 'production')[]
}

export interface Production {
  slug: string
  title: string
  /** Alternate billing, e.g. the Western-set "The Tamin' of the Shrew". */
  billedAs?: string
  role: string
  company: string
  year: number
  /** e.g. "Kroc Center, Coeur d'Alene · March 2026". */
  venue?: string
  director?: string
  /** One sentence for the production card. */
  summary: string
  /** A short paragraph about the concept, for the detail page. */
  concept: string[]
  /** 4–8 photos, in display order. */
  photos: Photo[]
  /** SEO description for this production's page. */
  metaDescription: string
}

export interface EarlierWork {
  role: string
  title: string
  year: number
}
