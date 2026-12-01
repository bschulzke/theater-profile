// Video clips. Use an unlisted YouTube or Vimeo link.
// Leave `embedUrl` empty to show a "coming soon" card instead of a player.
//
//   YouTube: https://www.youtube-nocookie.com/embed/<VIDEO_ID>
//   Vimeo:   https://player.vimeo.com/video/<VIDEO_ID>

export interface Video {
  title: string
  /** e.g. "Hamlet, Shakespeare Coeur d'Alene (2025)" */
  source: string
  embedUrl: string
  /** Shown while the clip isn't available yet. */
  pendingNote?: string
}

export const videos: Video[] = [
  {
    title: '“To be, or not to be” — Hamlet, Act 3, Scene 1',
    source: "Hamlet · Shakespeare Coeur d'Alene, 2025",
    embedUrl: 'https://www.youtube-nocookie.com/embed/FZCq1E7NYBs',
  },
  {
    title: 'Contemporary monologue',
    source: 'Self-tape',
    embedUrl: '', // TODO(Ben)
    pendingNote: 'Coming soon.',
  },
]
