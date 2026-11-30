<script setup lang="ts">
import { videos } from '@/data/video'
import { usePageMeta } from '@/lib/seo'
import PhotoPlaceholder from '@/components/PhotoPlaceholder.vue'

usePageMeta({
  title: 'Video',
  description:
    'Performance clips of Ben Schulzke, actor specializing in Shakespeare and classical work.',
})
</script>

<template>
  <div class="container page">
    <h1>Video</h1>
    <ul class="grid">
      <li v-for="v in videos" :key="v.title">
        <div class="player">
          <iframe
            v-if="v.embedUrl"
            :src="v.embedUrl"
            :title="`${v.title}, ${v.source}`"
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            allowfullscreen
          ></iframe>
          <PhotoPlaceholder v-else aspect="16 / 9" :label="v.pendingNote ?? 'Coming soon'" />
        </div>
        <h2>{{ v.title }}</h2>
        <p class="source">{{ v.source }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  gap: 2.5rem 2rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
}
.player {
  aspect-ratio: 16 / 9;
  background: var(--stage);
}
iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
h2 {
  font-size: 1.6rem;
  margin: 0.9rem 0 0.15rem;
}
.source {
  color: var(--muted);
  margin: 0;
}
</style>
