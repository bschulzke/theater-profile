<script setup lang="ts">
import { bio } from '@/data/bio'
import { productions } from '@/data/productions'
import { usePageMeta } from '@/lib/seo'
import { italicize } from '@/lib/format'
import ResponsivePhoto from '@/components/ResponsivePhoto.vue'

usePageMeta({ title: 'About' })

const paragraphs = bio.long.map((p) => italicize(p, bio.italicize))
const portrait = productions[0]?.photos.find((p) => p.src === 'hamlet/what-a-piece-of-work-is-man')
</script>

<template>
  <div class="container page layout">
    <div class="text">
      <h1>About</h1>
      <div class="prose">
        <p v-for="(runs, i) in paragraphs" :key="i">
          <template v-for="(run, j) in runs" :key="j">
            <cite v-if="run.em">{{ run.text }}</cite>
            <template v-else>{{ run.text }}</template>
          </template>
        </p>
      </div>
      <p class="links">
        <RouterLink class="button" to="/resume">Resume</RouterLink>
        <RouterLink class="button" to="/contact">Contact</RouterLink>
      </p>
    </div>
    <ResponsivePhoto
      v-if="portrait"
      class="portrait"
      :photo="portrait"
      aspect="4 / 5"
      sizes="(min-width: 56rem) 26rem, 92vw"
    />
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 2.5rem 4rem;
  align-items: start;
}
@media (min-width: 56rem) {
  .layout {
    grid-template-columns: 1fr 26rem;
  }
  .portrait {
    margin-top: 5.5rem;
  }
}
.prose p:first-child {
  font-size: 1.1875rem;
}
cite {
  font-style: italic;
}
.links {
  display: flex;
  gap: 0.6rem;
  margin-top: 2rem;
}
</style>
