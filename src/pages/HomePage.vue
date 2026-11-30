<script setup lang="ts">
import { site } from '@/data/site'
import { productions } from '@/data/productions'
import { homeQuote, pressFor } from '@/data/press'
import { usePageMeta } from '@/lib/seo'
import ResponsivePhoto from '@/components/ResponsivePhoto.vue'
import ProductionCard from '@/components/ProductionCard.vue'
import PressQuote from '@/components/PressQuote.vue'
import { headshot } from '@/lib/headshot'
import type { Photo } from '@/data/types'

usePageMeta({})

const featured = (photos: Photo[]) => photos.find((p) => p.featured) ?? photos[0]

const hamlet = productions.find((p) => p.slug === site.headlineCredit.production)!
const heroPhoto = featured(hamlet.photos)!
const quote = homeQuote()
// Until a verbatim quote is added, point to the review itself.
const review = pressFor(hamlet.slug).find((p) => p.kind === 'review')
</script>

<template>
  <section class="hero on-stage">
    <div class="hero-photo">
      <ResponsivePhoto
        :photo="heroPhoto"
        eager
        sizes="100vw"
        aspect="16 / 9"
        credit-style="overlay"
      />
    </div>
    <div class="hero-text">
      <div class="identity">
        <ResponsivePhoto
          v-if="headshot"
          class="headshot"
          :photo="headshot"
          aspect="4 / 5"
          sizes="7rem"
          eager
        />
        <div>
          <h1>{{ site.name }}</h1>
          <p class="tagline">{{ site.tagline }}</p>
          <p class="location">{{ site.location }}</p>
        </div>
      </div>
      <p class="credit-line">
        <RouterLink :to="`/productions/${hamlet.slug}`">{{ site.headlineCredit.text }}</RouterLink>
      </p>

      <PressQuote v-if="quote" :item="quote.item" :quote="quote.quote" />
      <p v-else-if="review" class="review-link">
        Reviewed by {{ review.critic }} in
        <a :href="review.url" rel="noopener" target="_blank">
          <cite>{{ review.publication }}</cite>
          <span class="visually-hidden"> (opens in a new tab)</span>
        </a>
      </p>

      <nav class="ctas" aria-label="Quick links">
        <RouterLink class="button" to="/productions">Productions</RouterLink>
        <RouterLink class="button" to="/resume">Resume</RouterLink>
        <RouterLink class="button" to="/contact">Contact</RouterLink>
      </nav>
    </div>
  </section>

  <section class="container recent" aria-labelledby="recent-heading">
    <h2 id="recent-heading" class="eyebrow">Recent work</h2>
    <ul class="cards">
      <li v-for="p in productions" :key="p.slug">
        <ProductionCard :production="p" heading-level="h3" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  background: var(--stage);
  color: var(--stage-ink);
}
.hero-photo :deep(.frame) {
  max-height: 88vh;
}
.hero-text {
  padding: 2rem var(--gutter) 3rem;
}
.identity {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}
.headshot {
  flex: none;
  width: clamp(5.5rem, 9vw, 7rem);
}
.headshot :deep(.credit) {
  font-size: 0.6875rem;
}
h1 {
  font-size: clamp(3rem, 7vw, 5.5rem);
  margin-bottom: 0.15em;
}
.tagline {
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-bottom: 0.25rem;
}
.location {
  color: var(--stage-muted);
  margin-bottom: 0;
}
.credit-line {
  font-family: var(--serif);
  font-size: 1.35rem;
  margin-bottom: 1.25rem;
}
.credit-line a,
.review-link a {
  color: var(--stage-ink);
}
.review-link {
  color: var(--stage-muted);
}
.ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.75rem;
}

/* Wide screens: the face sits left of center, so the text goes in the dark space to the right. */
@media (min-width: 60rem) {
  .hero-text {
    position: absolute;
    inset: 0 0 0 auto;
    width: 44%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 3rem var(--gutter) 3rem 2rem;
    background: linear-gradient(to right, transparent, rgb(15 14 13 / 0.75) 25%);
  }
}

.recent {
  padding-top: clamp(2.5rem, 6vw, 4rem);
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
