<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import type { Photo } from '@/data/types'
import { resolvePhoto } from '@/lib/photos'
import ResponsivePhoto from './ResponsivePhoto.vue'

const props = defineProps<{ photos: Photo[]; title: string }>()

const dialog = ref<HTMLDialogElement>()
const index = ref(0)
const current = computed(() => props.photos[index.value]!)
const large = computed(() => resolvePhoto(current.value.src))
let opener: HTMLElement | null = null

function open(i: number, event: Event) {
  opener = event.currentTarget as HTMLElement
  index.value = i
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function onClose() {
  nextTick(() => opener?.focus())
}

function step(delta: number) {
  const n = props.photos.length
  index.value = (index.value + delta + n) % n
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

// Clicking the dark backdrop (the dialog element itself) closes it.
function onBackdrop(e: MouseEvent) {
  if (e.target === dialog.value) close()
}
</script>

<template>
  <ul class="gallery">
    <li v-for="(photo, i) in photos" :key="photo.src" class="thumb">
      <ResponsivePhoto
        :photo="photo"
        aspect="16 / 10"
        sizes="(min-width: 72rem) 34rem, (min-width: 40rem) 46vw, 92vw"
        credit-style="overlay"
      />
      <button type="button" class="hit" @click="open(i, $event)">
        <span class="visually-hidden">View larger: {{ photo.alt }}</span>
      </button>
    </li>
  </ul>

  <dialog
    ref="dialog"
    class="lightbox on-stage"
    :aria-label="`${title} photos`"
    @close="onClose"
    @keydown="onKey"
    @click="onBackdrop"
  >
    <div v-if="photos.length" class="lb-inner">
      <img
        :src="large.large"
        :alt="current.alt"
        :width="large.width"
        :height="large.height"
        :style="{ aspectRatio: `${large.width} / ${large.height}` }"
      />
      <div class="lb-bar">
        <p class="lb-caption">
          <span v-if="current.caption">{{ current.caption }} · </span>
          <span>Photo: {{ current.credit }}</span>
          <span class="lb-count"> · {{ index + 1 }} of {{ photos.length }}</span>
        </p>
        <div class="lb-controls">
          <template v-if="photos.length > 1">
            <button type="button" class="button" @click="step(-1)">
              <span aria-hidden="true">←</span> Previous
            </button>
            <button type="button" class="button" @click="step(1)">
              Next <span aria-hidden="true">→</span>
            </button>
          </template>
          <button type="button" class="button" autofocus @click="close">Close</button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.thumb {
  position: relative;
  overflow: hidden;
}
.hit {
  position: absolute;
  inset: 0;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}
.hit:focus-visible {
  outline-offset: -3px;
}
.thumb :deep(img) {
  transition: transform 0.4s ease;
}
.thumb:hover :deep(img) {
  transform: scale(1.02);
}

.lightbox {
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgb(10 9 8 / 0.97);
  color: var(--stage-ink);
}
.lightbox::backdrop {
  background: rgb(0 0 0 / 0.85);
}
.lb-inner {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  height: 100%;
  padding: var(--gutter);
  pointer-events: none;
}
.lb-inner > * {
  pointer-events: auto;
}
img {
  max-width: 100%;
  max-height: calc(100dvh - 9rem);
  width: auto;
  height: auto;
  margin-inline: auto;
  object-fit: contain;
}
.lb-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  width: 100%;
  max-width: 72rem;
  margin-inline: auto;
}
.lb-caption {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--stage-muted);
}
.lb-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
