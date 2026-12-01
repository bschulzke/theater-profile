// Press: reviews, previews, awards and statements (quotes given directly, e.g. by a director).
//
// RULES
// - Quote text must be copied EXACTLY from the source. Never edit it, except
//   to use typographic apostrophes and quotes (’ “ ”).
// - Shorter versions for other pages go in `excerpts`, which are cut from the
//   stored text automatically; never retype a quote to shorten it.
// - If a line praises Ben together with other actors, use about: 'shared' and
//   say who in `context` (or quote the whole sentence).
// - Set verified: true only after checking the item against the source.
//   Unverified items do not appear anywhere on the site.

import type { PressItem, PressQuote, QuoteExcerpt, QuotePlacement } from './types'

export const press: PressItem[] = [
  {
    id: 'spokesman-hamlet',
    kind: 'review',
    publication: 'The Spokesman-Review',
    critic: 'Azaria Podplesky',
    date: '2025-10-22',
    url: 'https://www.spokesman.com/stories/2025/oct/22/stage-review-shakespeare-coeur-dalene-brings-inten/',
    production: 'hamlet',
    label: 'Review of Hamlet',
    verified: true,
    quotes: [
      {
        text: 'Schulzke portrays Hamlet as if he’s on the brink of breaking down…',
        about: 'ben',
        placement: ['home', 'production'],
      },
      {
        text: 'As Hamlet, Ophelia and Laertes, Schulzke, Simpson and Kittilstved, respectively, really blew me away.',
        about: 'shared',
        context: 'On the three leads',
        placement: ['production'],
      },
      {
        text: 'Seeing him and Schulzke battle it out, literally, in the final moments of the show was a real nail-biter.',
        about: 'shared',
        context: 'On the final duel with Laertes (Kittilstved)',
        placement: ['production'],
      },
      {
        text: 'It’s dark, but with lots of humor and sword-fighting, it’s wildly entertaining.',
        about: 'production',
        context: 'On the production',
        placement: ['production'],
      },
    ],
  },
  {
    id: 'inlander-best-of-2026',
    kind: 'award',
    publication: 'The Inlander',
    date: '2026', // TODO(Ben): optional, the exact date ('2026-MM-DD') if you have it
    url: '', // TODO(Ben): optional, link to the results page
    production: 'hamlet',
    label: 'Best of the Inland Northwest 2026 (readers’ poll)',
    detail: 'Hamlet: 2nd place, Best Local Theater Production',
    verified: true,
    quotes: [],
  },
  {
    id: 'spokesman-shrew-preview',
    kind: 'preview',
    publication: 'The Spokesman-Review',
    critic: 'Azaria Podplesky',
    date: '2026-03-12',
    url: 'https://www.spokesman.com/stories/2026/mar/12/shakespeare-coeur-dalene-puts-a-little-twang-on-th',
    production: 'taming-of-the-shrew',
    label: 'Preview of The Taming of the Shrew',
    verified: true,
    quotes: [],
  },
  {
    id: 'bowers-tranio',
    kind: 'statement',
    critic: 'Mary Bowers',
    role: 'Artistic Director',
    organization: 'Shakespeare Coeur d’Alene',
    production: 'taming-of-the-shrew',
    label: 'On Tranio in The Taming of the Shrew',
    verified: true, // approved for use by Mary Bowers
    quotes: [
      {
        text: 'After his brilliant performance of a broken and raging Hamlet, Ben switched gears completely to play the clever and cunning Tranio in our Wild West The Tamin’ of the Shrew. He brought so much to the role with wonderful comedic timing and effortless charm. He has great instincts and was up for trying almost anything to get his character just right.',
        about: 'ben',
        excerpts: [
          { placement: 'production', sentences: [2, 3] },
          { placement: 'about', sentences: [1], endAfter: 'clever and cunning Tranio' },
        ],
      },
    ],
  },
]

export const publishedPress = press.filter((p) => p.verified)

export function pressFor(production: string) {
  return publishedPress.filter((p) => p.production === production)
}

/** Split quote text into sentences (on . ! ? or … followed by a space). */
function sentencesOf(text: string) {
  return text.split(/(?<=[.!?…])\s+(?=\S)/)
}

/**
 * Cut an excerpt from a quote's stored text. Throws (failing the build) if the
 * excerpt doesn't match the text, so a cut can never silently go wrong.
 */
export function excerptText(text: string, excerpt: QuoteExcerpt) {
  const all = sentencesOf(text)
  const [first, ...rest] = excerpt.sentences
  const last = rest.length ? rest[rest.length - 1]! : first!
  const consecutive = excerpt.sentences.every((n, i) => n === first! + i)
  if (!first || !consecutive || first < 1 || last > all.length) {
    throw new Error(`Bad excerpt sentences ${excerpt.sentences} for: ${text.slice(0, 40)}…`)
  }
  let out = all.slice(first - 1, last).join(' ')
  if (excerpt.endAfter) {
    const at = out.indexOf(excerpt.endAfter)
    if (at < 0) throw new Error(`Excerpt phrase "${excerpt.endAfter}" not found in quote`)
    out = out.slice(0, at + excerpt.endAfter.length) + '…'
  }
  return out
}

export interface PlacedQuote {
  item: PressItem
  quote: PressQuote
  /** The text to show here: the full quote or an excerpt of it. */
  text: string
}

/** Every published quote (or excerpt) placed at `placement`, in data order. */
export function quotesFor(placement: QuotePlacement, items = publishedPress): PlacedQuote[] {
  return items.flatMap((item) =>
    item.quotes.flatMap((quote) => {
      const placed: PlacedQuote[] = []
      if (quote.placement?.includes(placement)) placed.push({ item, quote, text: quote.text })
      for (const ex of quote.excerpts ?? []) {
        if (ex.placement === placement)
          placed.push({ item, quote, text: excerptText(quote.text, ex) })
      }
      return placed
    }),
  )
}

/** The first quote placed on the homepage. */
export function homeQuote() {
  return quotesFor('home')[0]
}
