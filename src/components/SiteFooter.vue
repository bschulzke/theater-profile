<script setup lang="ts">
import { site } from '@/data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="container inner">
      <div>
        <p class="name">{{ site.name }}</p>
        <p>{{ site.tagline }}<br />{{ site.location }}</p>
      </div>
      <div class="contact">
        <a v-if="site.email" :href="`mailto:${site.email}`">{{ site.email }}</a>
        <RouterLink to="/contact">Get in touch</RouterLink>
        <a :href="site.devPortfolioUrl">Software Development</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 4rem;
  background: var(--stage);
  color: var(--stage-muted);
  font-size: 0.9375rem;
}
.inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 2.5rem;
}
p {
  margin: 0;
}
.name {
  font-family: var(--serif);
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--stage-ink);
  margin-bottom: 0.25rem;
}
.contact {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: flex-start;
}
a {
  color: var(--stage-ink);
}
:focus-visible {
  outline-color: var(--stage-ink);
}
</style>
