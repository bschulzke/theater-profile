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

export type PressKind = 'review' | 'preview' | 'award' | 'statement'

export interface PressItem {
  id: string
  /** 'statement' = a quote given directly (e.g. by a director), not published anywhere. */
  kind: PressKind
  /** Publication name, shown in italics. Omit for statements. */
  publication?: string
  /** Who wrote or said it: critic, writer or (for statements) the person. Omit for polls. */
  critic?: string
  /** The person's title, for statements, e.g. "Artistic Director". */
  role?: string
  /** The person's organization, for statements, e.g. "Shakespeare Coeur d'Alene". */
  organization?: string
  /** ISO date, e.g. '2025-10-22'; '2025-10' or '2025' if the exact day isn't known. */
  date?: string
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

export type QuotePlacement = 'home' | 'production' | 'about'

export interface PressQuote {
  /**
   * VERBATIM wording from the source. Never edit, trim or "tidy" it, except to
   * use typographic apostrophes and quotes (’ “ ”). Mark any omitted text
   * with … and never join separate sentences.
   */
  text: string
  /**
   * Who the praise is about:
   *  - 'ben': about Ben alone
   *  - 'shared': about Ben together with others (describe them in `context`)
   *  - 'production': about the show as a whole
   */
  about: 'ben' | 'shared' | 'production'
  /** Shown before the credit. Required for 'shared' quotes, e.g. "On the three leads". */
  context?: string
  /**
   * Where the FULL text is used. The Press page always shows the full text.
   * A quote with no placement (and no excerpts) only appears on the Press page.
   */
  placement?: QuotePlacement[]
  /** Shorter cuts of `text` for other places; built from the stored text, never retyped. */
  excerpts?: QuoteExcerpt[]
}

export interface QuoteExcerpt {
  placement: QuotePlacement
  /** Which sentences to keep, 1-based and consecutive, e.g. [2, 3]. */
  sentences: number[]
  /**
   * Cut the excerpt off right after this phrase and add "…".
   * The phrase must appear in the chosen sentences.
   */
  endAfter?: string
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

/** A stage credit without its own production page. */
export interface StageCredit {
  role: string
  title: string
  year: number
}

/** Stage credits at one company, listed under "Other Stage Credits". */
export interface CreditGroup {
  company: string
  credits: StageCredit[]
}
