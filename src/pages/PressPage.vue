<script setup lang="ts">
import { publishedPress } from '@/data/press'
import { getProduction } from '@/data/productions'
import { usePageMeta } from '@/lib/seo'
import { formatDate, pressKindLabel } from '@/lib/format'
import PressQuote from '@/components/PressQuote.vue'

usePageMeta({
  title: 'Press',
  description:
    "Reviews and press coverage of Ben Schulzke's Shakespeare work, including The Spokesman-Review on Hamlet and The Inlander's Best of the Inland Northwest 2026 readers' poll.",
})

// Newest first; undated items (statements) lead, since they're about current work.
const items = [...publishedPress].sort((a, b) => (b.date ?? '9999').localeCompare(a.date ?? '9999'))
</script>

<template>
  <div class="container page">
    <h1>Press</h1>
    <ol class="list">
      <li v-for="item in items" :key="item.id" class="item">
        <p class="eyebrow">
          {{ pressKindLabel[item.kind]
          }}<span v-if="item.date"> · {{ formatDate(item.date) }}</span>
        </p>
        <h2>
          <template v-if="item.publication">
            <a v-if="item.url" :href="item.url" rel="noopener" target="_blank">
              <cite>{{ item.publication }}</cite>
              <span class="visually-hidden"> (opens in a new tab)</span>
            </a>
            <cite v-else>{{ item.publication }}</cite>
          </template>
          <template v-else>{{ item.critic }}</template>
        </h2>
        <p class="meta">
          {{ item.label }}<span v-if="item.publication && item.critic"> · {{ item.critic }}</span
          ><span v-if="item.role"> · {{ item.role }}</span
          ><span v-if="item.organization">, {{ item.organization }}</span>
          <template v-if="item.production && getProduction(item.production)">
            ·
            <RouterLink :to="`/productions/${item.production}`">
              {{ getProduction(item.production)!.title }} production page
            </RouterLink>
          </template>
        </p>
        <p v-if="item.detail" class="detail">{{ item.detail }}</p>
        <div v-if="item.quotes.length" class="quotes quote-rule">
          <PressQuote v-for="(q, i) in item.quotes" :key="i" :item="item" :quote="q" />
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.list {
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  max-width: 48rem;
}
.item {
  border-top: 1px solid var(--rule);
  padding-block: 1.75rem;
}
.item .eyebrow {
  margin-bottom: 0.4rem;
}
h2 {
  font-size: 1.9rem;
  margin-bottom: 0.25rem;
}
h2 a {
  color: inherit;
}
.meta {
  color: var(--muted);
  margin: 0;
}
.detail {
  font-family: var(--serif);
  font-size: 1.35rem;
  margin: 0.75rem 0 0;
}
.quotes {
  display: grid;
  gap: 1.5rem;
  margin-top: 1.5rem;
}
</style>
