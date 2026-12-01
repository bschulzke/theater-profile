<script setup lang="ts">
import { site } from '@/data/site'
import { audio, awards, education, screen, theatre, training, vitals } from '@/data/resume'
import { educationalTheatre } from '@/data/productions'
import { usePageMeta } from '@/lib/seo'
import { headshot } from '@/lib/headshot'
import { resolvePhoto } from '@/lib/photos'
import ResponsivePhoto from '@/components/ResponsivePhoto.vue'

usePageMeta({
  title: 'Resume',
  description:
    'Acting resume for Ben Schulzke: Shakespeare Coeur d’Alene (Hamlet, Tranio), Hale Centre Theatre, The Chosen; training and awards.',
})

const hasPdf = __HAS_RESUME_PDF__
const headshotJpg = headshot ? resolvePhoto(headshot.src).largeJpg : undefined
const fileBase = site.name.toLowerCase().replace(/\s+/g, '-')

const mediaSections = [
  { id: 'screen', heading: 'Film / Television', rows: screen },
  { id: 'audio', heading: 'Voice / Audio Drama', rows: audio },
].filter((s) => s.rows.length)
</script>

<template>
  <div class="container page resume">
    <header class="head">
      <ResponsivePhoto
        v-if="headshot"
        class="headshot"
        :photo="headshot"
        aspect="4 / 5"
        sizes="9rem"
      />
      <div class="head-text">
        <h1>{{ site.name }}</h1>
        <p class="tagline">{{ site.tagline }} · {{ site.location }}</p>
        <ul class="vitals">
          <li v-for="v in vitals" :key="v.label">
            <span class="label">{{ v.label }}</span> {{ v.value }}
          </li>
        </ul>
      </div>
      <div v-if="headshotJpg || hasPdf" id="downloads" class="downloads">
        <p class="label">Downloads</p>
        <a
          v-if="headshotJpg"
          class="button"
          :href="headshotJpg"
          :download="`${fileBase}-headshot.jpg`"
        >
          Headshot (JPG)
        </a>
        <a v-if="hasPdf" class="button button--solid" :href="site.resumePdf" download>
          Resume (PDF)
        </a>
      </div>
    </header>

    <section aria-labelledby="theatre-heading">
      <h2 id="theatre-heading">Theatre</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Production</th>
              <th scope="col">Company</th>
              <th scope="col">Director</th>
              <th scope="col">Year</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in theatre" :key="r.production">
              <td class="role">{{ r.role }}</td>
              <td>
                <RouterLink v-if="r.slug" :to="`/productions/${r.slug}`">
                  <cite>{{ r.production }}</cite>
                </RouterLink>
                <cite v-else>{{ r.production }}</cite>
              </td>
              <td>{{ r.company }}</td>
              <td>{{ r.director }}</td>
              <td>{{ r.year }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section
      v-for="group in mediaSections"
      :key="group.id"
      :aria-labelledby="`${group.id}-heading`"
    >
      <h2 :id="`${group.id}-heading`">{{ group.heading }}</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Production</th>
              <th scope="col">Company</th>
              <th scope="col">Year</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in group.rows" :key="r.production">
              <td class="role">{{ r.role }}</td>
              <td>
                <cite>{{ r.production }}</cite>
              </td>
              <td>{{ r.company }}</td>
              <td>{{ r.year }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="earlier-heading">
      <h2 id="earlier-heading">Educational Theatre</h2>
      <p class="sub">{{ educationalTheatre.company }}</p>
      <ul class="plain">
        <li v-for="c in educationalTheatre.credits" :key="c.title">
          <span class="role">{{ c.role }}</span
          >, <cite>{{ c.title }}</cite> ({{ c.year }})
        </li>
      </ul>
    </section>

    <div class="cols">
      <section aria-labelledby="training-heading">
        <h2 id="training-heading">Training</h2>
        <ul class="plain">
          <li v-for="t in training" :key="t.area">
            <span class="role">{{ t.area }}</span> — {{ t.detail }}
          </li>
        </ul>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ul class="plain">
          <li v-for="e in education" :key="e.school">
            <span class="role">{{ e.school }}</span> — {{ e.degree }}, {{ e.year }}
          </li>
        </ul>
      </section>
    </div>

    <section aria-labelledby="awards-heading">
      <h2 id="awards-heading">Awards</h2>
      <p class="sub">{{ awards.heading }}</p>
      <ul class="plain">
        <li v-for="a in awards.items" :key="`${a.year}-${a.award}`">
          <span class="year">{{ a.year }}</span> {{ a.award }}
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.resume {
  max-width: 60rem;
}
.head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid var(--ink);
}
.downloads {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  scroll-margin-top: 1.5rem;
}
.downloads .label {
  width: 100%;
  margin: 0;
}
.headshot {
  flex: none;
  width: 9rem;
}
.head-text {
  flex: 1 1 16rem;
}
.head h1 {
  margin-bottom: 0.1em;
}
.tagline {
  color: var(--muted);
  margin-bottom: 0.5rem;
}
.vitals {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-right: 0.25rem;
}
section {
  margin-top: 2.25rem;
}
h2 {
  font-size: 1.6rem;
  margin-bottom: 0.6rem;
}
.sub {
  color: var(--muted);
  margin: -0.4rem 0 0.5rem;
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9875rem;
}
th {
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  padding: 0 1rem 0.4rem 0;
  border-bottom: 1px solid var(--rule);
}
td {
  padding: 0.6rem 1rem 0.6rem 0;
  border-bottom: 1px solid var(--rule);
  vertical-align: top;
}
.role {
  font-weight: 600;
}
cite {
  font-style: italic;
}
.plain {
  margin: 0;
  padding: 0;
  list-style: none;
}
.plain li {
  padding: 0.2rem 0;
}
.year {
  display: inline-block;
  min-width: 3.25rem;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 0 2.5rem;
}

/* Narrow screens: each table row becomes a stacked block. */
@media (max-width: 40rem) {
  thead {
    display: none;
  }
  table,
  tbody,
  tr,
  td {
    display: block;
  }
  tr {
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--rule);
  }
  td {
    border: 0;
    padding: 0;
  }
  td:empty {
    display: none;
  }
}
</style>
