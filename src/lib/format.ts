/**
 * '2025-10-22' → 'Oct 22, 2025', '2025-10' → 'Oct 2025', '2025' → '2025'.
 * Uses UTC so prerendered and client output match.
 */
export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-')
  if (!month) return year ?? iso
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day ?? 1))).toLocaleDateString(
    'en-US',
    { year: 'numeric', month: 'short', day: day ? 'numeric' : undefined, timeZone: 'UTC' },
  )
}

/** Split text into runs, marking any of `titles` for italics. */
export function italicize(text: string, titles: string[]) {
  if (!titles.length) return [{ text, em: false }]
  const escaped = [...titles]
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'g')
  return text
    .split(re)
    .filter(Boolean)
    .map((part) => ({ text: part, em: titles.includes(part) }))
}

/** Display names for press item kinds. */
export const pressKindLabel = {
  review: 'Review',
  preview: 'Preview',
  award: 'Award',
  statement: 'Testimonial',
} as const
