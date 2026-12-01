<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'
import { heroBackdropStyle, homeHeroPhoto } from '@/lib/hero'

const route = useRoute()
const onStage = computed(() => route.name === 'home')
// On the homepage the header sits directly above the hero photo, so it shares
// the hero's background colour.
const homeBackdrop = heroBackdropStyle(homeHeroPhoto.src)

const links = [
  { to: '/productions', label: 'Productions' },
  { to: '/video', label: 'Video' },
  { to: '/press', label: 'Press' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <header
    class="site-header"
    :class="{ 'on-stage': onStage }"
    :style="onStage ? homeBackdrop : undefined"
  >
    <div class="container bar">
      <RouterLink to="/" class="wordmark">{{ site.name }}</RouterLink>
      <nav aria-label="Main">
        <ul>
          <li v-for="link in links" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  border-bottom: 1px solid var(--rule);
  background: var(--paper);
}
.site-header.on-stage {
  /* Only on the homepage, directly above the hero photo. */
  background: var(--hero-bg, var(--stage));
  color: var(--stage-ink);
  border-bottom-color: transparent;
}
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  padding-block: 1.1rem;
}
.wordmark {
  font-family: var(--serif);
  font-size: 1.6rem;
  font-weight: 600;
  color: inherit;
  text-decoration: none;
  letter-spacing: 0.01em;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
nav a {
  display: inline-block;
  padding-block: 0.35rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-bottom: 1px solid transparent;
}
nav a:hover {
  border-bottom-color: currentColor;
}
nav a.router-link-active {
  border-bottom-color: var(--accent);
}
.on-stage nav a.router-link-active {
  border-bottom-color: var(--stage-ink);
}
@media (max-width: 40rem) {
  ul {
    gap: 0.1rem 1.1rem;
  }
}
</style>
