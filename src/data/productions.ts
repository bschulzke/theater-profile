// Productions and their photos. Order here = order on the site.
//
// Adding photos: put the original in photos-originals/ named <show>_<name>.jpg,
// run `npm run images`, then add an entry below with src '<show>/<name>'.
// Every photo needs alt text and a photographer credit.

import type { EarlierWork, Production } from './types'

// TODO(Ben): confirm Jack Wade took all Hamlet photos and that we have permission.
const HAMLET_CREDIT = 'Jack Wade'

export const productions: Production[] = [
  {
    slug: 'hamlet',
    title: 'Hamlet',
    role: 'Hamlet',
    company: "Shakespeare Coeur d'Alene",
    year: 2025,
    director: 'Mary T. Bowers',
    summary: "Title role in a modern-dress Hamlet with Shakespeare's text unchanged.",
    concept: ["A modern-dress adaptation, with Shakespeare's text unchanged."],
    metaDescription:
      "Ben Schulzke as Hamlet in Shakespeare Coeur d'Alene's modern-dress Hamlet (2025): production photos, press and credits.",
    photos: [
      {
        src: 'hamlet/disgusted',
        alt: 'Close-up of Ben Schulzke as Hamlet, bearded, sneering in disgust against a black background.',
        credit: HAMLET_CREDIT,
        featured: true,
        focus: '40% 30%',
      },
      {
        src: 'hamlet/shouting-at-gertrude',
        alt: 'Hamlet, in a dark suit, shouts while holding a small picture up to a weeping Gertrude in a sequined gown.',
        caption: 'Hamlet and Gertrude',
        credit: HAMLET_CREDIT,
        focus: '55% 40%',
      },
      {
        src: 'hamlet/what-a-piece-of-work-is-man',
        alt: 'Hamlet, holding a book, gazes upward and reaches toward the stage lights.',
        caption: '“What a piece of work is a man”',
        credit: HAMLET_CREDIT,
        focus: '45% 35%',
      },
      {
        src: 'hamlet/standing',
        alt: 'Hamlet stands alone in darkness under a single overhead light, head bowed.',
        credit: HAMLET_CREDIT,
        focus: '45% 40%',
      },
    ],
  },
  {
    slug: 'taming-of-the-shrew',
    title: 'The Taming of the Shrew',
    billedAs: 'The Tamin’ of the Shrew',
    role: 'Tranio',
    company: "Shakespeare Coeur d'Alene",
    year: 2026,
    venue: "Kroc Center, Coeur d'Alene · March 2026",
    director: 'Mary Bowers',
    summary: 'Tranio in a Western-set Taming of the Shrew.',
    concept: ['Set in the Old West, with cowboy boots, fringe and Southern accents.'],
    metaDescription:
      "Ben Schulzke as Tranio in Shakespeare Coeur d'Alene's Western-set Taming of the Shrew (2026).",
    // TODO(Ben): add Shrew photos (shrew_<name>.jpg) and their photographer credit.
    photos: [],
  },
]

/** High school work, listed under "Earlier Work" (no detail pages). */
export const earlierWork: EarlierWork[] = [
  { role: 'John Proctor', title: 'The Crucible', year: 2017 },
  { role: 'Puck', title: 'A Midsummer Night’s Dream', year: 2016 },
  { role: 'Everyman', title: 'Everyman', year: 2015 },
]
export const earlierWorkNote = 'Pleasant Grove High School'

export function getProduction(slug: string) {
  return productions.find((p) => p.slug === slug)
}
