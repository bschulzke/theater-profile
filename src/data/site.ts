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

  /**
   * Public email shown on the Contact page and in the footer.
   * Leave empty to show only the contact form.
   * TODO(Ben): decide whether to publish an email address (a dedicated
   * address such as a forwarding alias keeps your personal inbox private).
   */
  email: '',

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
   * Headshot photo id from `npm run images` (e.g. 'headshot/main'), or '' for none.
   * TODO(Ben): add a headshot to photos-originals/ as headshot_main.jpg.
   */
  headshot: '',
  headshotCredit: '',

  /** Default description for search engines and link previews. */
  metaDescription:
    "Ben Schulzke is a Carson City–based actor specializing in Shakespeare and classical work, with recent credits including the title role in Hamlet and Tranio in The Taming of the Shrew with Shakespeare Coeur d'Alene.",

  /** Photo used for link previews (Facebook, iMessage, Slack, etc.). */
  socialImage: 'hamlet/disgusted',

  resumePdf: '/ben-schulzke-resume.pdf',
}
