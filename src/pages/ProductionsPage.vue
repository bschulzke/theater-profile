<script setup lang="ts">
import { earlierWork, earlierWorkNote, productions } from '@/data/productions'
import { usePageMeta } from '@/lib/seo'
import ProductionCard from '@/components/ProductionCard.vue'

usePageMeta({
  title: 'Productions',
  description:
    "Shakespeare productions featuring Ben Schulzke, including Hamlet and The Taming of the Shrew with Shakespeare Coeur d'Alene.",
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

    <section class="section earlier" aria-labelledby="earlier-heading">
      <h2 id="earlier-heading">Earlier Work</h2>
      <p class="eyebrow">{{ earlierWorkNote }}</p>
      <ul>
        <li v-for="w in earlierWork" :key="w.title">
          <span class="role">{{ w.role }}</span
          >, <cite>{{ w.title }}</cite>
          <span class="year">({{ w.year }})</span>
        </li>
      </ul>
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
.earlier {
  border-top: 1px solid var(--rule);
  padding-top: 2rem;
}
.earlier h2 {
  font-size: 1.75rem;
  margin-bottom: 0.25rem;
}
.earlier ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.earlier li {
  padding: 0.35rem 0;
}
.role {
  font-weight: 600;
}
.year {
  color: var(--muted);
}
</style>
