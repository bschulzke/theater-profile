<script setup lang="ts">
import { computed } from 'vue'
import type { Photo } from '@/data/types'
import { resolvePhoto } from '@/lib/photos'

const props = withDefaults(
  defineProps<{
    photo: Photo
    /** The `sizes` attribute: how wide the image renders. */
    sizes?: string
    /** Crop to this aspect ratio (e.g. '4 / 3'); default is the photo's own. */
    aspect?: string
    /** Use for above-the-fold images. */
    eager?: boolean
    /** Where to show the photographer credit. */
    creditStyle?: 'below' | 'overlay'
  }>(),
  { sizes: '100vw', aspect: undefined, eager: false, creditStyle: 'below' },
)

const img = computed(() => resolvePhoto(props.photo.src))
</script>

<template>
  <figure class="photo" :class="`credit-${creditStyle}`">
    <div class="frame" :style="{ aspectRatio: aspect ?? `${img.width} / ${img.height}` }">
      <picture>
        <source type="image/webp" :srcset="img.webpSrcset" :sizes="sizes" />
        <img
          :src="img.fallback"
          :srcset="img.jpgSrcset"
          :sizes="sizes"
          :alt="photo.alt"
          :width="img.width"
          :height="img.height"
          :loading="eager ? 'eager' : 'lazy'"
          :fetchpriority="eager ? 'high' : undefined"
          decoding="async"
          :style="{ objectPosition: photo.focus ?? 'center' }"
        />
      </picture>
    </div>
    <figcaption class="credit">Photo: {{ photo.credit }}</figcaption>
  </figure>
</template>

<style scoped>
.photo {
  margin: 0;
  position: relative;
}
.frame {
  overflow: hidden;
  background: var(--stage-2);
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.credit {
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  color: var(--muted);
  margin-top: 0.35rem;
}
:global(.on-stage) .credit {
  color: var(--stage-muted);
}
.credit-overlay .credit {
  position: absolute;
  right: 0.5rem;
  bottom: 0.4rem;
  margin: 0;
  padding: 0.1rem 0.4rem;
  color: rgb(255 255 255 / 0.85);
  background: rgb(0 0 0 / 0.45);
}
</style>
