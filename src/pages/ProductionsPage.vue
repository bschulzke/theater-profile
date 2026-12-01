<script setup lang="ts">
import { otherStageCredits, productions } from '@/data/productions'
import { usePageMeta } from '@/lib/seo'
import ProductionCard from '@/components/ProductionCard.vue'

usePageMeta({
  title: 'Productions',
  description:
    'Shakespeare productions featuring Ben Schulzke, including Hamlet and The Taming of the Shrew with Shakespeare Coeur d’Alene.',
})
</script>

<template>
  <div class="container page">
    <h1>Productions</h1>
    <ul class="grid">
      <li v-for="p in productions" :key="p.slug">
        <ProductionCard :production="p" />
      </li>
    </ul>

    <section class="section other" aria-labelledby="other-heading">
      <h2 id="other-heading">Other Stage Credits</h2>
      <div v-for="group in otherStageCredits" :key="group.company" class="group">
        <h3 class="eyebrow">{{ group.company }}</h3>
        <ul>
          <li v-for="c in group.credits" :key="c.title">
            <span class="role">{{ c.role }}</span
            >, <cite>{{ c.title }}</cite
            >{{ ' ' }}
            <span class="year">({{ c.year }})</span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: 3rem 2rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
}
.other {
  border-top: 1px solid var(--rule);
  padding-top: 2rem;
}
.other h2 {
  font-size: 1.75rem;
  margin-bottom: 0.25rem;
}
.group + .group {
  margin-top: 1.25rem;
}
.group h3 {
  margin: 0.75rem 0 0.1rem;
}
.other ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.other li {
  padding: 0.35rem 0;
}
.role {
  font-weight: 600;
}
.year {
  color: var(--muted);
}
</style>
