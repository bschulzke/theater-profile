# Ben Schulzke — Actor Portfolio Site

Vue SPA portfolio for a stage actor specializing in Shakespeare and classical work (also open to any straight play; NOT musicals). Primary audience: artistic directors and casting people at regional/classical theatres (e.g. Lake Tahoe-area Shakespeare companies). They spend under a minute on the site, so the homepage must instantly show: face, name, type of work, strongest credit, contact.

Stack: Vue 3 + vue-router, prerendered with vite-ssg (one static HTML file per page), deployed as a static-assets Cloudflare Worker (`wrangler.jsonc`, `public/_headers`; settings in README.md). See README.md for commands.

## Git workflow
- **`main` is what's live; `development` is the next release.** Every push to `main` triggers a Cloudflare Workers build and deploy. Non-production branch builds are turned off in Cloudflare, so pushing `development` doesn't build anything.
- **Never commit directly to `main`.** Work on `development`. Small fixes (typos, captions, data tweaks) are committed straight to `development`. Larger or experimental work (a new page, a redesign) goes on a feature branch off `development` (e.g. `feature/<topic>`) and is merged back into `development` when done.
- Push `development` to GitHub freely as a backup. Check changes locally with `npm run build` + `npm run preview`.
- **Release only when Ben explicitly approves:** `git switch main && git merge --ff-only development && git push`, then switch back to `development`. Fast-forward only, so `main` never gets commits that `development` lacks and nothing ever needs merging back.
- Urgent live fix: commit it to `development` and release. Only if `development` holds unapproved work, branch the fix off `main`, release it, then merge `main` into `development`.
- Don't open pull requests unless Ben asks.

## Principles
- **Content lives in data files, not components.** All copy, credits, press, photo lists and captions go in `src/data/` so Ben can edit text without touching Vue code. This file mirrors that content; when they disagree, `src/data/` is what the site shows.
- **Photos lead the design.** Restrained, classical-but-modern aesthetic; let production photography carry the visual weight. No musical-theatre styling or language anywhere.
- **Privacy:** never publish street address, phone number, or references' contact details. Location appears only as "Carson City, NV · Reno–Tahoe area". Public contact is the email address ben@benschulzke.com.
- **Every photo shows a photographer credit**, rendered as "Photo: <name>". `credit` is a required field on every photo in `src/data/productions.ts`; the headshot's credit is `headshotCredit` in `src/data/site.ts`, and the headshot is hidden if that is empty. Never display a photo without a credit.
- **Press quotes are verbatim and attributed.** Reviews: critic, publication, date, link. Statements (e.g. from a director): person, title, organization. Never edit a quote's wording; the only allowed change is typographic apostrophes and quotes (’ “ ”), used consistently in all quote text. Shorter versions are `excerpts` cut automatically from the stored text (whole sentences, or cut after a phrase and marked with …), never retyped. Never present shared praise as solo praise: shared quotes carry a `context` label.
- **Curly quotes and apostrophes everywhere** (’ “ ”) in anything the site shows: copy, names (Shakespeare Coeur d’Alene), quotes, alt text, page titles and meta descriptions. Straight ' and " belong only in code.
- **Discoverable by name search.** Directors will Google "Ben Schulzke actor". Every page ships real prerendered HTML with its own `<title>`, meta description, canonical link and Open Graph tags; `sitemap.xml` and `robots.txt` are generated at build.
- **Link previews:** every page uses `public/og-image.jpg` (1200×630, built by `npm run og`) with og:image:alt "Ben Schulzke as Hamlet" and the short bio as og:description. The site's base URL is one value, `siteUrl` in `src/data/site.ts` (currently `https://benschulzke.com`).
- Accessible (alt text on every image, keyboard nav, good contrast) and fast (responsive, lazy-loaded, WebP images).

## Site map
1. **Home** — hero: Hamlet close-up with name, "Actor · Shakespeare & Classical", location line, strongest credit, the Spokesman-Review pull quote, and buttons to Productions, Resume, Contact. Directly below: headshot on the left; short bio, "More about Ben" (About) and "Download headshot & resume" (Resume page downloads) on the right, stacked on mobile. Then "Recent work" production cards.
2. **Productions** — card per show linking to a detail page. Order: Hamlet, Taming of the Shrew, then a smaller "Other Stage Credits" section grouped by company, adult credits first: Hale Centre Theatre, Sandy, UT (The Body Double, *One for the Pot*, 2022), then Pleasant Grove High School (the three Educational Theatre credits). Data: `otherStageCredits` in `src/data/productions.ts`. Play titles in card summaries are italicized automatically.
   Detail page: role, company, year, venue, director, short concept note, photos (lightbox), press quotes, links to press coverage, photo credits.
3. **Video** — embedded clips (YouTube/Vimeo unlisted). "Coming soon" cards until clips exist.
4. **Press** — every published item, newest first (undated statements first): the Mary Bowers testimonial, the Shrew preview, the Inlander poll placement, the Hamlet review with its pull quotes.
5. **About** — long bio, then the first sentence of Mary Bowers’s quote (cut after "…clever and cunning Tranio…") with the accent left rule, then Resume/Contact buttons. Headshot alongside.
6. **Resume** — web version with headshot, vitals and a Downloads block (`#downloads`): headshot JPG, plus the PDF (`public/ben-schulzke-resume.pdf`) once that file exists.
7. **404** — full-bleed stage photo (`notFoundPhoto` in `src/data/site.ts`, credited "Photo: Jack Wade") behind "This page has exited, pursued." and a link home.
8. **Contact** — email ben@benschulzke.com as a mailto link (also in the footer on every page), the only contact method (no form), and an agent block (hidden while empty).

## Content

### Bio (long) — `src/data/bio.ts`
Ben Schulzke is an actor whose recent work has centered on Shakespeare. He played the title role in Shakespeare Coeur d’Alene’s *Hamlet* (2025), which The Spokesman-Review praised for its intensity and which readers voted 2nd for Best Local Theater Production in The Inlander’s Best of the Inland Northwest 2026 poll. He returned to the company in 2026 as Tranio in a Western-set *Taming of the Shrew*. His other stage credits include *One for the Pot* at Hale Centre Theatre, and on screen he has appeared in *The Chosen*.

Ben started working on Shakespeare in high school. He competed at the Utah Shakespeare Festival and placed in both the monologue and ensemble scene categories. Based in Carson City, Nevada, he focuses on Shakespeare and the classics and works in straight plays of every kind. He also holds a B.S. in Computer Science from Brigham Young University.

### Bio (short) — `metaDescription` in `src/data/site.ts`
Used for search descriptions, og:description and the homepage section below the hero.

Ben Schulzke is a Carson City–based actor specializing in Shakespeare and classical work, with recent credits including the title role in Hamlet and Tranio in The Taming of the Shrew with Shakespeare Coeur d’Alene.

### Resume — `src/data/resume.ts`

**Vitals:** Height 5′10″ · Eyes Brown · Hair Brown

**Theatre**
| Role | Production | Company | Year | Director |
|---|---|---|---|---|
| Tranio | The Taming of the Shrew | Shakespeare Coeur d’Alene | 2026 | Mary Bowers |
| Hamlet | Hamlet | Shakespeare Coeur d’Alene | 2025 | Mary Bowers |
| The Body Double | One for the Pot | Hale Centre Theatre | 2022 | — |

**Film / Television**
| Role | Production | Company | Year |
|---|---|---|---|
| Supporting | The Chosen | VidAngel Studios | 2020 |

**Voice / Audio Drama**
| Role | Production | Company | Year |
|---|---|---|---|
| Lennox | Celestial Horizons (audio drama) | Celestial Horizons | 2021 |

**Educational Theatre** (Pleasant Grove High School): John Proctor, *The Crucible* (2017) · Puck, *A Midsummer Night’s Dream* (2016) · Everyman, *Everyman* (2015)

**Training:** Stage combat (rapier) — Brian Rempel and Sarah Davies, Spokane Combat Core

**Education:** Brigham Young University — B.S. Computer Science, 2024

**Awards** (Utah Shakespeare Festival — High School Competition): 2017 3rd Place, Monologues · 2015 2nd Place, Ensemble Scene · 2014 1st Place, Sweepstakes · 2013 1st Place, Sweepstakes · 2013 3rd Place, Ensemble Scene

### Press — `src/data/press.ts`
- **Hamlet review** — Azaria Podplesky, The Spokesman-Review, Oct 22, 2025.
  https://www.spokesman.com/stories/2025/oct/22/stage-review-shakespeare-coeur-dalene-brings-inten/
  1. “Schulzke portrays Hamlet as if he’s on the brink of breaking down…” — about Ben; homepage hero + Hamlet page.
  2. “As Hamlet, Ophelia and Laertes, Schulzke, Simpson and Kittilstved, respectively, really blew me away.” — shared; context "On the three leads"; Hamlet page.
  3. “Seeing him and Schulzke battle it out, literally, in the final moments of the show was a real nail-biter.” — shared; context "On the final duel with Laertes (Kittilstved)"; Hamlet page.
  4. “It’s dark, but with lots of humor and sword-fighting, it’s wildly entertaining.” — production-level; context "On the production"; Hamlet page.
- **Inlander Best of the Inland Northwest 2026 (readers’ poll)** — Hamlet: 2nd place, Best Local Theater Production. Verified by Ben. Dated "2026"; exact date and results link optional.
- **Shrew preview** (a preview, not a review) — Azaria Podplesky, The Spokesman-Review, Mar 12, 2026.
  https://www.spokesman.com/stories/2026/mar/12/shakespeare-coeur-dalene-puts-a-little-twang-on-th
- **Director testimonial on Tranio** (approved for use; no publication, URL or date) — Mary Bowers, Artistic Director, Shakespeare Coeur d’Alene:
  “After his brilliant performance of a broken and raging Hamlet, Ben switched gears completely to play the clever and cunning Tranio in our Wild West The Tamin’ of the Shrew. He brought so much to the role with wonderful comedic timing and effortless charm. He has great instincts and was up for trying almost anything to get his character just right.”
  Full text on the Press page; sentences 2–3 on the Shrew page; sentence 1 cut after "clever and cunning Tranio…" on the About page.

### Productions — `src/data/productions.ts`
- **Hamlet** (2025): "A modern-dress adaptation, with Shakespeare’s text unchanged." Six photos (disgusted close-up [featured], shouting at Gertrude, "What a piece of work is a man", standing, huddle, prayer scene), all credited "Photo: Jack Wade" (stills from his production video).
- **The Taming of the Shrew** (2026), billed as "The Tamin’ of the Shrew"; Kroc Center, Coeur d’Alene · March 2026: "Set in the Old West, with cowboy boots, fringe and Southern accents." Two photos (Tranio [featured], Tranio and Lucentio), credited "Photo: Jack Wade".

### Headshot
`photos-originals/headshot.JPG` → photo id `headshot/main`, credited "Photo: Kiana Bates". Used on the homepage (below the hero), About and Resume, and as the download on the Resume page.

### Video — `src/data/video.ts`
- Hamlet "To be, or not to be" from the production recording — pending permission. "Coming soon" card until then.
- Self-taped contemporary monologue — TODO(Ben).

## Images
- Originals go in `photos-originals/` (git-ignored). Never commit originals.
- `npm run images` generates web versions into `src/assets/photos/<show>/` (800, 1200 and 2000px long edge, WebP + JPEG, EXIF stripped) using sharp, and records sizes in `manifest.json`. Originals are named `<show>_<name>.jpg` (id `<show>/<name>`), or a single word like `headshot.jpg` (id `headshot/main`). The generated files are committed.
- Photo metadata (src, alt text, caption, credit, featured flag, focus point; order = array order) lives in `src/data/productions.ts`.
- Until real photos are in place, show neutral placeholders of the correct aspect ratio.
- `npm run og` rebuilds `public/og-image.jpg`; `npm run favicons` rebuilds the favicons from `public/favicon.svg`.
- `manifest.json` also records each photo's `backdrop` (average colour down its right edge). Hero photos (homepage and every production page) sit on that colour and fade their right edge into it (the homepage also fades the bottom edge when stacked), so no seam shows where the photo ends; the homepage header uses it too. `npm run og` uses the same colour. Nothing to keep in sync by hand.
