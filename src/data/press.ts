// Press: reviews, previews and awards.
//
// RULES
// - Quote text must be copied EXACTLY from the source. Never edit it.
// - If a line praises Ben together with other actors, use about: 'shared' and
//   say who in `context` (or quote the whole sentence).
// - Set verified: true only after checking the item against the source.
//   Unverified items do not appear anywhere on the site.

import type { PressItem } from './types'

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
    // Possible additions (paste exact wording from the article):
    //   { text: '…blew me away…', about: 'shared', context: 'on the leads', placement: ['production'] },
    //   { text: '…nail-biter…', about: 'production', placement: ['production'] },
    //   { text: '…dark… wildly entertaining…', about: 'production', placement: ['production'] },
    quotes: [
      {
        text: "Schulzke portrays Hamlet as if he's on the brink of breaking down…",
        about: 'ben',
        placement: ['home', 'production'],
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
  // TODO: director quote on Tranio, pending from Mary Bowers. When it arrives:
  // {
  //   id: 'bowers-tranio', kind: 'review', publication: "Shakespeare Coeur d'Alene",
  //   critic: 'Mary Bowers, Director', date: '2026-..-..', production: 'taming-of-the-shrew',
  //   label: 'From the director', verified: true,
  //   quotes: [{ text: '…exact words…', about: 'ben', placement: ['production'] }],
  // },
]

export const publishedPress = press.filter((p) => p.verified)

export function pressFor(production: string) {
  return publishedPress.filter((p) => p.production === production)
}

/** The first verified quote marked for the homepage, with its source. */
export function homeQuote() {
  for (const item of publishedPress) {
    const quote = item.quotes.find((q) => q.placement?.includes('home'))
    if (quote) return { item, quote }
  }
  return undefined
}
