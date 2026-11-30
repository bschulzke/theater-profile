<script setup lang="ts">
import { useHead } from '@unhead/vue'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { personJsonLd } from '@/lib/seo'

useHead({
  htmlAttrs: { lang: 'en' },
  meta: [{ name: 'theme-color', content: '#0f0e0d' }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(personJsonLd()) }],
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  background: var(--ink);
  color: var(--paper);
  font-weight: 600;
}
.skip-link:focus {
  top: 1rem;
}
main {
  display: block;
  min-height: 60vh;
}
main:focus {
  outline: none;
}
</style>
