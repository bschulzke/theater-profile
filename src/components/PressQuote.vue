<script setup lang="ts">
import type { PressItem, PressQuote } from '@/data/types'
import { formatDate } from '@/lib/format'

defineProps<{ item: PressItem; quote: PressQuote; size?: 'large' | 'normal' }>()
</script>

<template>
  <figure class="pull" :class="size === 'large' && 'pull--large'">
    <blockquote :cite="item.url || undefined">
      <p>“{{ quote.text }}”</p>
    </blockquote>
    <figcaption>
      <span v-if="quote.about === 'shared' && quote.context" class="context">
        {{ quote.context }} ·
      </span>
      <span v-if="item.critic">{{ item.critic }}, </span>
      <a v-if="item.url" :href="item.url" rel="noopener" target="_blank">
        <cite>{{ item.publication }}</cite>
        <span class="visually-hidden"> (opens in a new tab)</span>
      </a>
      <cite v-else>{{ item.publication }}</cite>
      <span>, {{ formatDate(item.date) }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.pull {
  margin: 0;
}
blockquote {
  margin: 0;
}
blockquote p {
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.6rem;
  line-height: 1.25;
  margin: 0 0 0.6rem;
}
.pull--large blockquote p {
  font-size: clamp(1.6rem, 3vw, 2.25rem);
}
figcaption {
  font-size: 0.9375rem;
  color: var(--muted);
}
.on-stage figcaption {
  color: var(--stage-muted);
}
.on-stage a {
  color: var(--stage-ink);
}
cite {
  font-style: italic;
}
.context {
  font-style: italic;
}
</style>
