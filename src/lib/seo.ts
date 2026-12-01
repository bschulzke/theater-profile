import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'
import { headshot } from './headshot'
import { resolvePhoto } from './photos'

export const SITE_URL = site.siteUrl.replace(/\/$/, '')

const absolute = (path: string) => (/^https?:/.test(path) ? path : SITE_URL + path)

interface PageMeta {
  /** Page name; becomes "<title> · Ben Schulzke". Omit on the homepage. */
  title?: string
  /** Search-result description for this page. Defaults to the short bio. */
  description?: string
}

export function usePageMeta(meta: PageMeta) {
  const route = useRoute()
  const title = meta.title ? `${meta.title} · ${site.name}` : `${site.name} · ${site.tagline}`
  const description = meta.description ?? site.metaDescription
  const canonical = SITE_URL + (route.path === '/' ? '/' : route.path.replace(/\/$/, ''))
  const og = site.ogImage

  useHead({
    title,
    link: [{ rel: 'canonical', href: canonical }],
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: title },
      // Link previews always use the short bio, whatever the page.
      { property: 'og:description', content: site.metaDescription },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: absolute(og.path) },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: String(og.width) },
      { property: 'og:image:height', content: String(og.height) },
      { property: 'og:image:alt', content: og.alt },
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
    image: absolute(headshot ? resolvePhoto(headshot.src).large : site.ogImage.path),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Carson City',
      addressRegion: 'NV',
      addressCountry: 'US',
    },
  }
}
