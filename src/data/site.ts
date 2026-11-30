// Site-wide details: name, tagline, contact, agent.

export const site = {
  name: 'Ben Schulzke',
  tagline: 'Actor · Shakespeare & Classical',
  location: 'Carson City, NV · Reno–Tahoe area',

  /** The single strongest credit, shown under the name on the homepage. */
  headlineCredit: {
    text: "Hamlet (title role) — Shakespeare Coeur d'Alene, 2025",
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
   * Headshot photo id from `npm run images`. Shown on the homepage and resume
   * only once `headshotCredit` is filled in (no photo appears without a credit).
   */
  headshot: 'headshot/main',
  headshotCredit: '', // TODO(Ben): photographer's name

  /** Default description for search engines and link previews. */
  metaDescription:
    "Ben Schulzke is a Carson City–based actor specializing in Shakespeare and classical work, with recent credits including the title role in Hamlet and Tranio in The Taming of the Shrew with Shakespeare Coeur d'Alene.",

  /** Photo used for link previews (Facebook, iMessage, Slack, etc.). */
  socialImage: 'hamlet/disgusted',

  resumePdf: '/ben-schulzke-resume.pdf',
}
