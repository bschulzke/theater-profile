<script setup lang="ts">
import { ref } from 'vue'
import { site } from '@/data/site'
import { usePageMeta } from '@/lib/seo'

usePageMeta({
  title: 'Contact',
  description: `Contact ${site.name}, actor based in Carson City, NV (Reno–Tahoe area), about casting and auditions.`,
})

type Status = 'idle' | 'sending' | 'sent' | 'error'
const status = ref<Status>('idle')

// Netlify Forms: the prerendered HTML contains this form, so Netlify detects it at deploy
// time. We submit with fetch so visitors stay on the page.
async function submit(event: Event) {
  const form = event.target as HTMLFormElement
  status.value = 'sending'
  try {
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
    if (!res.ok) throw new Error(String(res.status))
    status.value = 'sent'
    form.reset()
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div class="container page layout">
    <div>
      <h1>Contact</h1>
      <p class="lede">For casting, auditions and availability.</p>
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

    <div>
      <div v-if="status === 'sent'" class="notice" role="status">
        <h2>Thank you.</h2>
        <p>Your message has been sent. Ben will reply by email.</p>
      </div>

      <form
        v-else
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="company-website"
        class="form"
        @submit.prevent="submit"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p class="visually-hidden" aria-hidden="true">
          <label
            >Leave this empty <input name="company-website" tabindex="-1" autocomplete="off"
          /></label>
        </p>

        <label for="c-name">Name</label>
        <input id="c-name" name="name" type="text" autocomplete="name" required />

        <label for="c-email">Email</label>
        <input id="c-email" name="email" type="email" autocomplete="email" required />

        <label for="c-org">Theatre / organization <span class="opt">(optional)</span></label>
        <input id="c-org" name="organization" type="text" autocomplete="organization" />

        <label for="c-message">Message</label>
        <textarea id="c-message" name="message" rows="6" required></textarea>

        <p v-if="status === 'error'" class="error" role="alert">
          Sorry, the message didn't go through. Please try again<span v-if="site.email">
            or email {{ site.email }}</span
          >.
        </p>

        <button class="button button--solid" type="submit" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Send message' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 2.5rem 5rem;
}
@media (min-width: 52rem) {
  .layout {
    grid-template-columns: 1fr 1.2fr;
  }
}
.lede {
  font-family: var(--serif);
  font-size: 1.5rem;
}
.email {
  font-size: 1.25rem;
}
.location {
  color: var(--muted);
}
.agent {
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--rule);
}
.form {
  display: grid;
  gap: 0.35rem;
  max-width: 34rem;
}
label {
  font-weight: 600;
  font-size: 0.9375rem;
  margin-top: 0.75rem;
}
.opt {
  font-weight: 400;
  color: var(--muted);
}
input,
textarea {
  width: 100%;
  padding: 0.7rem 0.8rem;
  font: inherit;
  color: inherit;
  background: #fff;
  border: 1px solid #a79f93;
  border-radius: var(--radius);
}
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 0;
  border-color: var(--accent);
}
textarea {
  resize: vertical;
}
button {
  justify-self: start;
  margin-top: 1.25rem;
}
button:disabled {
  opacity: 0.6;
  cursor: wait;
}
.error {
  color: var(--accent);
  margin: 0.75rem 0 0;
}
.notice h2 {
  margin-bottom: 0.25rem;
}
</style>
