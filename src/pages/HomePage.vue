<script setup lang="ts">
import { site } from '@/data/site'
import { productions } from '@/data/productions'
import { heroBackdropStyle, homeHeroPhoto, homeProduction } from '@/lib/hero'
import { homeQuote, pressFor } from '@/data/press'
import { usePageMeta } from '@/lib/seo'
import ResponsivePhoto from '@/components/ResponsivePhoto.vue'
import ProductionCard from '@/components/ProductionCard.vue'
import PressQuote from '@/components/PressQuote.vue'
import { headshot } from '@/lib/headshot'

usePageMeta({})

const hamlet = homeProduction
const heroPhoto = homeHeroPhoto
const quote = homeQuote()
// Until a verbatim quote is added, point to the review itself.
const review = pressFor(hamlet.slug).find((p) => p.kind === 'review')
</script>

<template>
  <section class="hero on-stage" :style="heroBackdropStyle(heroPhoto.src)">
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
      <h1>{{ site.name }}</h1>
      <p class="tagline">{{ site.tagline }}</p>
      <p class="location">{{ site.location }}</p>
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

  <section v-if="headshot" class="container intro" aria-label="About Ben">
    <ResponsivePhoto class="intro-photo" :photo="headshot" sizes="(min-width: 48rem) 18rem, 92vw" />
    <div class="intro-text">
      <p class="intro-bio">{{ site.metaDescription }}</p>
      <p class="intro-links">
        <RouterLink to="/about">More about Ben</RouterLink>
        <RouterLink to="/resume#downloads">Download headshot &amp; resume</RouterLink>
      </p>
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
  background: var(--hero-bg, var(--stage)); /* the photo's backdrop colour */
  color: var(--stage-ink);
}
.hero-photo :deep(.frame) {
  max-height: 88vh;
  background: transparent; /* let the faded edges show the hero background */
}
/* Fade the photo into the hero background where it meets it, so no seam
   shows. Masked on the <img> only, so the credit overlay stays solid.
   Stacked layout: the text sits below the photo, so fade the bottom edge.
   The face and beard end at ~85% of the height, so they stay fully opaque. */
.hero-photo :deep(img) {
  -webkit-mask-image: linear-gradient(to bottom, #000 86%, transparent);
  mask-image: linear-gradient(to bottom, #000 86%, transparent);
}
/* Stacked but landscape (e.g. a phone on its side): the photo's height cap
   makes it narrower than the screen, so fade its right edge too. */
@media (max-width: 59.99rem) and (min-aspect-ratio: 14 / 9) {
  .hero-photo :deep(img) {
    -webkit-mask-image:
      linear-gradient(to bottom, #000 86%, transparent),
      linear-gradient(to right, #000 80%, transparent);
    mask-image:
      linear-gradient(to bottom, #000 86%, transparent),
      linear-gradient(to right, #000 80%, transparent);
    -webkit-mask-composite: source-in;
    mask-composite: intersect;
  }
}
.hero-text {
  padding: 2rem var(--gutter) 3rem;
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
  margin-bottom: 1.5rem;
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
    background: linear-gradient(
      to right,
      transparent,
      color-mix(in srgb, var(--hero-bg) 75%, transparent) 25%
    );
  }
  /* Side-by-side layout: the text is on the right, so fade the right edge.
     The face spans ~24–62% of the photo's width, so the fade starts at 65%.
     The bottom edge meets the page below, not the hero background, so it
     isn't faded here. */
  .hero-photo :deep(img) {
    -webkit-mask-image: linear-gradient(to right, #000 65%, transparent);
    mask-image: linear-gradient(to right, #000 65%, transparent);
  }
}

.intro {
  display: grid;
  gap: 1.5rem 3rem;
  align-items: center;
  padding-top: clamp(2.5rem, 6vw, 4rem);
}
@media (min-width: 48rem) {
  .intro {
    grid-template-columns: 18rem 1fr;
  }
}
.intro-photo {
  max-width: 18rem;
}
.intro-bio {
  font-family: var(--serif);
  font-size: clamp(1.4rem, 2.4vw, 1.75rem);
  line-height: 1.35;
  max-width: 34rem;
}
.intro-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin: 0;
  font-weight: 600;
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
