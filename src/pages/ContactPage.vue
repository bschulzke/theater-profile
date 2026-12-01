<script setup lang="ts">
import { site } from '@/data/site'
import { usePageMeta } from '@/lib/seo'

usePageMeta({
  title: 'Contact',
  description: `Contact ${site.name}, actor based in Carson City, NV (Reno–Tahoe area), about casting and auditions.`,
})
</script>

<template>
  <div class="container page contact">
    <h1>Contact</h1>
    <p class="lede">For casting, auditions and availability, email Ben directly.</p>
    <p v-if="site.email" class="email">
      <a :href="`mailto:${site.email}`">{{ site.email }}</a>
    </p>
    <p class="location">{{ site.location }}</p>

    <section v-if="site.agent.name" class="agent" aria-labelledby="agent-heading">
      <h2 id="agent-heading" class="eyebrow">Representation</h2>
      <p>
        <strong>{{ site.agent.name }}</strong
        ><br v-if="site.agent.agency" />{{ site.agent.agency }}
        <template v-if="site.agent.email">
          <br /><a :href="`mailto:${site.agent.email}`">{{ site.agent.email }}</a>
        </template>
        <template v-if="site.agent.url">
          <br /><a :href="site.agent.url" rel="noopener">{{ site.agent.url }}</a>
        </template>
      </p>
    </section>
  </div>
</template>

<style scoped>
/* One short column: with only an email address, a narrow measure keeps the
   heading, lede and address reading as one block. */
.contact {
  max-width: calc(var(--measure) + 2 * var(--gutter));
  /* Keep the left edge in line with the header's on wide screens. */
  margin-inline: max(0px, (100% - var(--wide)) / 2) auto;
}
.lede {
  font-family: var(--serif);
  font-size: 1.5rem;
  line-height: 1.35;
}
.email {
  margin-block: 1.75rem 0.5rem;
  font-family: var(--serif);
  font-size: clamp(1.6rem, 4.5vw, 2.25rem);
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.location {
  color: var(--muted);
}
.agent {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--rule);
}
</style>
