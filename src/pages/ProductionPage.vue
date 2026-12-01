<script setup lang="ts">
import { computed } from 'vue'
import { getProduction } from '@/data/productions'
import { pressFor, quotesFor } from '@/data/press'
import { usePageMeta } from '@/lib/seo'
import { heroBackdropStyle, heroPhotoOf } from '@/lib/hero'
import { formatDate, pressKindLabel } from '@/lib/format'
import ResponsivePhoto from '@/components/ResponsivePhoto.vue'
import PhotoGallery from '@/components/PhotoGallery.vue'
import PhotoPlaceholder from '@/components/PhotoPlaceholder.vue'
import PressQuote from '@/components/PressQuote.vue'
import NotFoundPage from './NotFoundPage.vue'

const props = defineProps<{ slug: string }>()

// Prerendered pages are per-slug, so resolving once at setup is enough.
const production = getProduction(props.slug)
const press = production ? pressFor(production.slug) : []
const quotes = quotesFor('production', press)
// Source links; statements have no source to link to (their quote shows above).
const pressLinks = press.filter((item) => item.kind !== 'statement')
const hero = production ? heroPhotoOf(production) : undefined
const credits = computed(() => [...new Set(production?.photos.map((p) => p.credit))].join(', '))

if (production) {
  usePageMeta({
    title:
      production.role === production.title
        ? `${production.title} (title role)`
        : `${production.role}, ${production.title}`,
    description: production.metaDescription,
  })
}
</script>

<template>
  <NotFoundPage v-if="!production" />
  <article v-else>
    <div class="hero on-stage" :style="heroBackdropStyle(hero?.src)">
      <ResponsivePhoto
        v-if="hero"
        :photo="hero"
        eager
        aspect="21 / 9"
        sizes="100vw"
        credit-style="overlay"
      />
      <PhotoPlaceholder v-else aspect="21 / 9" label="Production photos coming soon" />
    </div>

    <div class="container page">
      <p class="eyebrow"><RouterLink to="/productions">Productions</RouterLink></p>
      <h1>{{ production.title }}</h1>
      <p v-if="production.billedAs" class="billed">
        Billed as <cite>{{ production.billedAs }}</cite>
      </p>

      <div class="layout">
        <dl class="facts">
          <div>
            <dt>Role</dt>
            <dd>{{ production.role }}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>{{ production.company }}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{{ production.year }}</dd>
          </div>
          <div v-if="production.venue">
            <dt>Venue</dt>
            <dd>{{ production.venue }}</dd>
          </div>
          <div v-if="production.director">
            <dt>Director</dt>
            <dd>{{ production.director }}</dd>
          </div>
        </dl>

        <div class="prose">
          <p v-for="(para, i) in production.concept" :key="i" class="concept">{{ para }}</p>

          <div v-if="quotes.length" class="quotes quote-rule">
            <PressQuote
              v-for="(q, i) in quotes"
              :key="i"
              :item="q.item"
              :quote="q.quote"
              :text="q.text"
            />
          </div>

          <ul v-if="pressLinks.length" class="press-links">
            <li v-for="item in pressLinks" :key="item.id">
              <span class="kind">{{ pressKindLabel[item.kind] }}:</span>{{ ' ' }}
              <a v-if="item.url" :href="item.url" rel="noopener" target="_blank">
                <cite>{{ item.publication }}</cite>
                <span class="visually-hidden"> (opens in a new tab)</span>
              </a>
              <cite v-else>{{ item.publication }}</cite>
              <span v-if="item.critic"> · {{ item.critic }}</span>
              <span v-if="item.date"> · {{ formatDate(item.date) }}</span>
              <span v-if="item.detail"> · {{ item.detail }}</span>
            </li>
          </ul>
        </div>
      </div>

      <section class="section" aria-labelledby="photos-heading">
        <h2 id="photos-heading">Photos</h2>
        <template v-if="production.photos.length">
          <PhotoGallery :photos="production.photos" :title="production.title" />
          <p class="credits">Photography: {{ credits }}</p>
        </template>
        <p v-else class="muted">Production photos coming soon.</p>
      </section>
    </div>
  </article>
</template>

<style scoped>
.hero {
  background: var(--hero-bg, var(--stage)); /* the photo's backdrop colour */
}
.hero :deep(.frame) {
  max-height: 70vh;
  background: transparent; /* let the faded edge show the hero background */
}
/* On wide screens the height cap makes the photo narrower than the screen
   (from an aspect ratio of about 0.7 × 21/9 ≈ 49/30), leaving the hero
   background to its right. Fade the photo's right edge into it so no seam
   shows. Masked on the <img> only, so the credit stays solid. */
@media (min-aspect-ratio: 49 / 30) {
  .hero :deep(.photo img) {
    -webkit-mask-image: linear-gradient(to right, #000 80%, transparent);
    mask-image: linear-gradient(to right, #000 80%, transparent);
  }
}
.eyebrow a {
  color: inherit;
}
h1 {
  margin-bottom: 0.2em;
}
.billed {
  font-family: var(--serif);
  font-size: 1.3rem;
  color: var(--muted);
}
.layout {
  display: grid;
  gap: 2rem 4rem;
  margin-top: 2rem;
}
@media (min-width: 50rem) {
  .layout {
    grid-template-columns: 16rem 1fr;
  }
}
.facts {
  margin: 0;
  display: grid;
  gap: 0.9rem;
  align-content: start;
}
.facts div {
  border-top: 1px solid var(--rule);
  padding-top: 0.6rem;
}
dt {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}
dd {
  margin: 0.1rem 0 0;
  font-size: 1.125rem;
}
.concept {
  font-family: var(--serif);
  font-size: 1.5rem;
  line-height: 1.35;
}
.quotes {
  display: grid;
  gap: 2rem;
  margin: 2rem 0;
}
.press-links {
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.9375rem;
}
.press-links li {
  padding: 0.3rem 0;
}
.kind {
  font-weight: 600;
}
.credits,
.muted {
  color: var(--muted);
  font-size: 0.9375rem;
  margin-top: 1rem;
}
</style>
