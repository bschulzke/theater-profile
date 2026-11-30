import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'
import { resolvePhoto } from './photos'

export const SITE_URL = __SITE_URL__.replace(/\/$/, '')

const absolute = (path: string) => (/^https?:/.test(path) ? path : SITE_URL + path)

interface PageMeta {
  /** Page name; becomes "<title> · Ben Schulzke". Omit on the homepage. */
  title?: string
  description?: string
  /** Photo id for link previews. */
  image?: string
}

export function usePageMeta(meta: PageMeta) {
  const route = useRoute()
  const title = meta.title ? `${meta.title} · ${site.name}` : `${site.name} · ${site.tagline}`
  const description = meta.description ?? site.metaDescription
  const image = absolute(resolvePhoto(meta.image ?? site.socialImage).og)
  const canonical = SITE_URL + (route.path === '/' ? '/' : route.path.replace(/\/$/, ''))

  useHead({
    title,
    link: [{ rel: 'canonical', href: canonical }],
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  })
}

/** schema.org Person data so search engines connect the site to the name. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: 'Actor',
    description: site.metaDescription,
    url: SITE_URL + '/',
    image: absolute(resolvePhoto(site.socialImage).og),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Carson City',
      addressRegion: 'NV',
      addressCountry: 'US',
    },
  }
}
