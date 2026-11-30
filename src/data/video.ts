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
    title: '“To be, or not to be”',
    source: "Hamlet · Shakespeare Coeur d'Alene, 2025",
    embedUrl: '', // TODO: pending permission to use the production recording
    pendingNote: 'Clip from the production recording, coming soon.',
  },
  {
    title: 'Contemporary monologue',
    source: 'Self-tape',
    embedUrl: '', // TODO(Ben)
    pendingNote: 'Coming soon.',
  },
]
