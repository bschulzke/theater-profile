<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { site } from '@/data/site'

useHead({
  title: `Page not found · ${site.name}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <div class="container page prose">
    <p class="eyebrow">404</p>
    <h1>This page has exited, pursued.</h1>
    <p>The page you were looking for isn't here.</p>
    <p><RouterLink class="button" to="/">Back to the homepage</RouterLink></p>
  </div>
</template>
