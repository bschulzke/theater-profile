# Ben Schulzke — Actor Portfolio

Vue 3 + vite-ssg site, prerendered to static HTML and deployed as a static-assets Cloudflare Worker.
See `CLAUDE.md` for the content and design rules.

## Commands

```sh
npm install
npm run dev        # local dev server
npm run images     # build web photos from photos-originals/ (add -- --force to redo all)
npm run favicons   # regenerate favicon.ico + apple-touch-icon.png from public/favicon.svg
npm run og         # regenerate public/og-image.jpg (link-preview image)
npm run build      # type-check + prerender every page into dist/
npm run preview    # serve dist/ locally
npm run lint
```

## Editing content

All text lives in `src/data/`. You shouldn't need to touch any `.vue` file.

| File             | What's in it                                                    |
| ---------------- | --------------------------------------------------------------- |
| `site.ts`        | Name, tagline, location, email, agent, headshot, SEO, site URL  |
| `bio.ts`         | About page bio                                                  |
| `resume.ts`      | Resume tables, skills, training, awards                         |
| `productions.ts` | Productions, concept notes, photos (alt text + credit required) |
| `press.ts`       | Reviews and quotes (verbatim only; `verified: true` to publish) |
| `video.ts`       | Video embeds                                                    |

Search the project for `TODO(Ben)` to find everything still waiting on you.

## Adding photos

1. Put the original in `photos-originals/` named `<show>_<name>.jpg`
   (e.g. `shrew_wedding.jpg`). Originals are git-ignored; never commit them.
2. Run `npm run images`. Web versions appear in `src/assets/photos/<show>/`.
3. Add an entry in `src/data/productions.ts` with `src: 'shrew/wedding'`,
   alt text and the photographer credit.
4. Commit the generated files in `src/assets/photos/`.

## Link-preview image

`public/og-image.jpg` is what Facebook, iMessage, Slack, LinkedIn etc. show
when someone shares any page. `npm run og` rebuilds it from the homepage hero
photo, name, tagline and photo credit in `src/data/`; rerun it after changing
any of those, then check the result before committing.

## Resume PDF

Drop the file at `public/ben-schulzke-resume.pdf`; the Download button appears
automatically on the next build.

## Deployment (Cloudflare Workers)

The site is a static-assets-only Cloudflare Worker, configured in
`wrangler.jsonc` (Worker name `benschulzke`, serving `./dist`). There is no
Worker script; Cloudflare serves the prerendered files directly.
Workers Builds deploys it from GitHub. Settings (Workers & Pages → the Worker →
Settings → Build):

| Setting                      | Value                                        |
| ---------------------------- | -------------------------------------------- |
| Production branch            | `main`                                       |
| Build command                | `npm run build`                              |
| Deploy command               | `npx wrangler deploy`                        |
| Build variable               | `NODE_OPTIONS` = `--max-old-space-size=4096` |
| Non-production branch builds | Off (so pushes to `development` don't build) |

- Node version: Cloudflare reads `.node-version` (24).
- Headers: `public/_headers` is copied into `dist/` and sets the security
  headers (including HSTS) on every response, plus a one-year immutable `Cache-Control` on
  `/assets/*` (hashed filenames, so safe to cache forever).
- 404s: the build writes `dist/404.html`, and `not_found_handling: "404-page"`
  in `wrangler.jsonc` serves it, with a 404 status, for any unknown URL.
- Check the config locally: `npm run build && npx wrangler deploy --dry-run`.
- Wrangler is a devDependency, locked in `package-lock.json`, so builds and
  `npx wrangler` use that version rather than downloading the latest. Update
  it deliberately with `npm install -D wrangler@latest`.
- Contact: there is no form; the Contact page and the footer show
  ben@benschulzke.com as a mailto link.
- The site's address lives in one place, `siteUrl` in `src/data/site.ts`;
  canonical links, link-preview image URLs and the sitemap all come from it,
  so update it if the domain changes.

Cloudflare builds and deploys every push to `main`. Day-to-day work happens
on `development` (not built), and a release fast-forwards `main` to it:

```sh
git switch main && git merge --ff-only development && git push
git switch development
```

See "Git workflow" in `CLAUDE.md` for the full rules.
