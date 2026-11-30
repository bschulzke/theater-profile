<script setup lang="ts">
withDefaults(defineProps<{ label?: string; aspect?: string }>(), {
  label: 'Photos coming soon',
  aspect: '16 / 10',
})
</script>

<template>
  <div class="placeholder" :style="{ aspectRatio: aspect }" role="img" :aria-label="label">
    <span aria-hidden="true">{{ label }}</span>
  </div>
</template>

<style scoped>
.placeholder {
  display: grid;
  place-items: center;
  background:
    radial-gradient(ellipse at 50% 0%, rgb(255 255 255 / 0.07), transparent 60%), var(--stage-2);
  color: var(--stage-muted);
  font-size: 0.8125rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
</style>
