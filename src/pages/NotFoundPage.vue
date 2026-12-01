<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { site } from '@/data/site'
import { heroBackdropStyle } from '@/lib/hero'
import { resolvePhoto } from '@/lib/photos'

useHead({
  title: `Page not found · ${site.name}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})

const photo = site.notFoundPhoto
const img = resolvePhoto(photo.src)
</script>

<template>
  <section class="not-found on-stage" :style="heroBackdropStyle(photo.src)">
    <!-- Full-bleed background photo, cropped to fill the section. -->
    <picture class="bg">
      <source type="image/webp" :srcset="img.webpSrcset" sizes="100vw" />
      <img
        :src="img.fallback"
        :srcset="img.jpgSrcset"
        sizes="100vw"
        :alt="photo.alt"
        :width="img.width"
        :height="img.height"
        fetchpriority="high"
        :style="{ objectPosition: photo.focus ?? 'center' }"
      />
    </picture>
    <p class="credit">Photo: {{ photo.credit }}</p>
    <div class="content">
      <div class="container">
        <p class="eyebrow">404</p>
        <h1>This page has exited, pursued.</h1>
        <p class="lede">The page you were looking for isn’t here.</p>
        <p><RouterLink class="button" to="/">Back to the homepage</RouterLink></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  position: relative;
  display: grid;
  align-items: end;
  min-height: min(48rem, 82svh);
  background: var(--hero-bg, var(--stage));
  color: var(--stage-ink);
  overflow: hidden;
}
/* The photo fills the whole section behind the text. */
.bg img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.credit {
  position: absolute;
  z-index: 2; /* above the text scrim */
  right: 0.5rem;
  bottom: 0.4rem;
  margin: 0;
  padding: 0.1rem 0.4rem;
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  color: rgb(255 255 255 / 0.85);
  background: rgb(0 0 0 / 0.45);
}
/* A dark scrim rising from the bottom keeps the text readable over the stage floor. */
.content {
  position: relative;
  z-index: 1;
  padding-block: 8rem 3rem;
  background: linear-gradient(
    to top,
    color-mix(in srgb, var(--hero-bg, #000) 85%, transparent) 30%,
    transparent
  );
}
.eyebrow {
  color: var(--stage-muted);
}
h1 {
  font-size: clamp(2.4rem, 6vw, 4.25rem);
  max-width: 14em;
  margin-bottom: 0.3em;
}
.lede {
  font-size: 1.125rem;
  color: var(--stage-ink);
  margin-bottom: 1.5rem;
}
</style>
