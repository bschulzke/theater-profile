<script setup lang="ts">
import { computed } from 'vue'
import type { Production } from '@/data/types'
import { italicize } from '@/lib/format'
import ResponsivePhoto from './ResponsivePhoto.vue'
import PhotoPlaceholder from './PhotoPlaceholder.vue'

const props = defineProps<{ production: Production; headingLevel?: 'h2' | 'h3' }>()
const photo = computed(
  () => props.production.photos.find((p) => p.featured) ?? props.production.photos[0],
)
// Italicize the play's title in the summary, with or without a leading "The"
// ("…a Western-set Taming of the Shrew").
const summary = computed(() => {
  const title = props.production.title
  return italicize(props.production.summary, [title, title.replace(/^The /, '')])
})
</script>

<template>
  <article class="card">
    <ResponsivePhoto
      v-if="photo"
      :photo="photo"
      aspect="16 / 10"
      sizes="(min-width: 50rem) 34rem, 92vw"
      credit-style="overlay"
    />
    <PhotoPlaceholder v-else />
    <component :is="headingLevel ?? 'h2'" class="title">
      <RouterLink :to="`/productions/${production.slug}`" class="stretched">
        {{ production.title }}
      </RouterLink>
    </component>
    <p class="meta">{{ production.role }} · {{ production.company }} · {{ production.year }}</p>
    <p class="summary">
      <template v-for="(run, i) in summary" :key="i">
        <cite v-if="run.em">{{ run.text }}</cite>
        <template v-else>{{ run.text }}</template>
      </template>
    </p>
  </article>
</template>

<style scoped>
.card {
  position: relative;
}
.title {
  font-size: 1.75rem;
  margin: 0.9rem 0 0.2rem;
}
.title a {
  color: inherit;
  text-decoration: none;
}
/* Whole card is clickable via the heading link. */
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
}
.card:hover .title a {
  text-decoration: underline;
  text-decoration-thickness: 1px;
}
.stretched:focus-visible {
  outline: none;
}
.stretched:focus-visible::after {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.meta {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--muted);
  margin-bottom: 0.4rem;
}
.summary {
  margin: 0;
}
</style>
