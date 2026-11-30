/** '2025-10-22' → 'Oct 22, 2025' (UTC, so prerendered and client output match). */
export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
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
