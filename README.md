# Ben Schulzke — Actor Portfolio

Vue 3 + vite-ssg site, prerendered to static HTML and deployed on Netlify.
See `CLAUDE.md` for the content and design rules.

## Commands

```sh
npm install
npm run dev        # local dev server
npm run images     # build web photos from photos-originals/ (add -- --force to redo all)
npm run favicons   # regenerate favicon.ico + apple-touch-icon.png from public/favicon.svg
npm run build      # type-check + prerender every page into dist/
npm run preview    # serve dist/ locally
npm run lint
```

## Editing content

All text lives in `src/data/`. You shouldn't need to touch any `.vue` file.

| File             | What's in it                                                     |
| ---------------- | ---------------------------------------------------------------- |
| `site.ts`        | Name, tagline, location, email, agent, headshot, SEO description |
| `bio.ts`         | About page bio                                                   |
| `resume.ts`      | Resume tables, skills, training, awards                          |
| `productions.ts` | Productions, concept notes, photos (alt text + credit required)  |
| `press.ts`       | Reviews and quotes (verbatim only; `verified: true` to publish)  |
| `video.ts`       | Video embeds                                                     |

Search the project for `TODO(Ben)` to find everything still waiting on you.

## Adding photos

1. Put the original in `photos-originals/` named `<show>_<name>.jpg`
   (e.g. `shrew_wedding.jpg`). Originals are git-ignored; never commit them.
2. Run `npm run images`. Web versions appear in `src/assets/photos/<show>/`.
3. Add an entry in `src/data/productions.ts` with `src: 'shrew/wedding'`,
   alt text and the photographer credit.
4. Commit the generated files in `src/assets/photos/`.

## Resume PDF

Drop the file at `public/ben-schulzke-resume.pdf`; the Download button appears
automatically on the next build.

## Deployment (Netlify)

Connect the repo in Netlify. `netlify.toml` sets the build command and output
directory. Netlify's `URL` variable sets canonical URLs, Open Graph image URLs
and the sitemap, so they follow the primary domain automatically.
The contact form uses Netlify Forms; submissions appear under **Forms** in the
Netlify dashboard (turn on email notifications there).
