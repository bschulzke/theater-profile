// Site-wide details: name, tagline, contact, agent.

import type { Photo } from './types'

export const site = {
  name: 'Ben Schulzke',
  tagline: 'Actor · Shakespeare & Classical',
  location: 'Carson City, NV · Reno–Tahoe area',

  /** The single strongest credit, shown under the name on the homepage. */
  headlineCredit: {
    text: 'Hamlet (title role) — Shakespeare Coeur d’Alene, 2025',
    production: 'hamlet',
  },

  /** Public email shown on the Contact page and in the footer. Leave empty to hide. */
  email: 'ben@benschulzke.com',

  /**
   * Representation. Leave `name` empty to hide the agent block.
   * Never put a personal phone number here.
   */
  agent: {
    name: '',
    agency: '',
    email: '',
    url: '',
  },

  /**
   * Headshot photo id from `npm run images`. Shown on the About and Resume pages
   * only once `headshotCredit` is filled in (no photo appears without a credit).
   */
  headshot: 'headshot/main',
  headshotCredit: 'Kiana Bates',

  /** Default description for search engines and link previews. */
  metaDescription:
    'Ben Schulzke is a Carson City–based actor specializing in Shakespeare and classical work, with recent credits including the title role in Hamlet and Tranio in The Taming of the Shrew with Shakespeare Coeur d’Alene.',

  /**
   * The site's public address, with no trailing slash. Used for canonical
   * links, link-preview images (which must be absolute URLs) and the sitemap.
   * Change it here if the domain changes.
   */
  siteUrl: 'https://benschulzke.com',

  /**
   * Link-preview image (Facebook, iMessage, Slack, LinkedIn, etc.), used on
   * every page. Regenerate it with `npm run og`.
   */
  ogImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Ben Schulzke as Hamlet',
  },

  resumePdf: '/ben-schulzke-resume.pdf',

  /** Background photo on the "page not found" (404) page. */
  notFoundPhoto: {
    src: '404/main',
    alt: 'An actor, seen from behind on an empty stage, raises a hand toward the stage lights.',
    credit: 'Jack Wade',
    focus: '52% 45%',
  } as Photo,

  devPortfolioUrl: 'https://dev.benschulzke.com/'
}
