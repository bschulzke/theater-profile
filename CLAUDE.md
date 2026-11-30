# Ben Schulzke — Actor Portfolio Site

Vue SPA portfolio for a stage actor specializing in Shakespeare and classical work (also open to any straight play; NOT musicals). Primary audience: artistic directors and casting people at regional/classical theatres (e.g. Lake Tahoe-area Shakespeare companies). They spend under a minute on the site, so the homepage must instantly show: face, name, type of work, strongest credit, contact.

## Principles
- **Content lives in data files, not components.** All copy, credits, press, photo lists and captions go in `src/data/` (TypeScript/JSON) so Ben can edit text without touching Vue code.
- **Photos lead the design.** Restrained, classical-but-modern aesthetic; let production photography carry the visual weight. No musical-theatre styling or language anywhere.
- **Privacy:** never publish street address, phone number, or references' contact details. Location appears only as "Carson City, NV · Reno–Tahoe area". Contact via email (or a contact form).
- **Every production photo shows a photographer credit** (from the data file). Never display a photo without one.
- **Press quotes are verbatim and attributed** (critic, publication, date, link). Never edit a quote's wording; never present shared praise as solo praise.
- **Discoverable by name search.** Directors will Google "Ben Schulzke actor". Use prerendering/static generation (e.g. vite-ssg) or equivalent so each page ships real HTML with proper `<title>`, meta description and Open Graph tags.
- Accessible (alt text on every image, keyboard nav, good contrast) and fast (responsive, lazy-loaded, WebP images).

## Site map
1. **Home** — headshot, name, "Actor · Shakespeare & Classical", location line; hero Hamlet photo with best pull quote; links to Resume, Productions, Contact.
2. **Productions** — card per show linking to a detail page. Order: Hamlet, Taming of the Shrew, then a smaller "Earlier Work" section (high school shows).
   Detail page: role, company, year, director, short concept note, 4–8 photos (lightbox), press quote(s), photo credits.
3. **Video** — embedded clips (YouTube/Vimeo unlisted). Placeholder until clips exist.
4. **Press** — pull quotes + links; Inlander poll placement.
5. **About** — bio (below).
6. **Resume** — web version + downloadable PDF (`public/ben-schulzke-resume.pdf`).
7. **Contact** — email ben@benschulzke.com + Netlify contact form; agent block (empty for now, easy to add later).

## Content

### Bio (long)
Ben Schulzke is an actor whose recent work has centered on Shakespeare. He played the title role in Shakespeare Coeur d'Alene's *Hamlet* (2025), which The Spokesman-Review praised for its intensity and which readers voted 2nd for Best Local Theater Production in The Inlander's Best of the Inland Northwest 2026 poll. He returned to the company in 2026 as Tranio in a Western-set *Taming of the Shrew*. His other stage credits include *One for the Pot* at Hale Centre Theatre, and on screen he has appeared in *The Chosen*.

Ben started working on Shakespeare in high school. He competed at the Utah Shakespeare Festival and placed in both the monologue and ensemble scene categories. Based in Carson City, Nevada, he focuses on Shakespeare and the classics and works in straight plays of every kind. He also holds a B.S. in Computer Science from Brigham Young University.

### Bio (short / meta description)
Ben Schulzke is a Carson City–based actor specializing in Shakespeare and classical work, with recent credits including the title role in Hamlet and Tranio in The Taming of the Shrew with Shakespeare Coeur d'Alene.

### Vitals
Height 5'10" · Eyes Brown · Hair Brown

### Theatre
| Role | Production | Company | Year | Director |
|---|---|---|---|---|
| Tranio | The Taming of the Shrew (Western-set "The Tamin' of the Shrew") | Shakespeare Coeur d'Alene | 2026 | Mary Bowers |
| Hamlet | Hamlet | Shakespeare Coeur d'Alene | 2025 | Mary T. Bowers |
| The Body Double | One for the Pot | Hale Centre Theatre | 2022 | — |

### Film / TV
| Role | Production | Company | Year |
|---|---|---|---|
| Supporting | The Chosen | VidAngel Studios | 2020 |

### Voice / Audio Drama
| Role | Production | Year |
|---|---|---|
| Lennox | Celestial Horizons (podcast / audio drama; voice role) | 2021 |

### Earlier Work (Pleasant Grove High School)
John Proctor, *The Crucible* (2017) · Puck, *A Midsummer Night's Dream* (2016) · Everyman, *Everyman* (2015)

### Awards (Utah Shakespeare Festival high school competition)
2017 3rd Place Monologues · 2015 2nd Place Ensemble Scene · 2014 1st Place Sweepstakes · 2013 1st Place Sweepstakes · 2013 3rd Place Ensemble Scene

### Training
Stage combat (rapier) — Brian Rempel and Sarah Davies, Spokane Combat Core.
The resume has no Special Skills section and does not list voice training or piano.

### Education
Brigham Young University — B.S. Computer Science, 2024

### Press
- **Hamlet review** — Azaria Podplesky, The Spokesman-Review, Oct. 22, 2025.
  https://www.spokesman.com/stories/2025/oct/22/stage-review-shakespeare-coeur-dalene-brings-inten/
  Pull quotes (all verified, in src/data/press.ts):
  1. "Schulzke portrays Hamlet as if he's on the brink of breaking down…" (homepage hero + Hamlet page)
  2. "As Hamlet, Ophelia and Laertes, Schulzke, Simpson and Kittilstved, respectively, really blew me away." (shared praise, Hamlet page)
  3. "Seeing him and Schulzke battle it out, literally, in the final moments of the show was a real nail-biter." (shared, final duel, Hamlet page)
  4. "It's dark, but with lots of humor and sword-fighting, it's wildly entertaining." (production-level, Hamlet page)
- **Inlander Best of the Inland Northwest 2026** — Hamlet, 2nd place, Best Local Theater Production (readers' poll). Verified by Ben.
- **Shrew preview** (not a review — label as preview/coverage) — Azaria Podplesky, The Spokesman-Review, Mar. 12, 2026.
  https://www.spokesman.com/stories/2026/mar/12/shakespeare-coeur-dalene-puts-a-little-twang-on-th
- **Director quote on Tranio** — TODO: pending from Mary Bowers. Attribute as "Mary Bowers, Director, Shakespeare Coeur d'Alene".

### Production notes
- Hamlet: modern-dress adaptation; Shakespeare's text unchanged. Photo credit: Jack Wade (the credit The Inlander used for the same photos).
- Taming of the Shrew: set in the Old West — cowboy boots, fringe, Southern accents. Kroc Center, Coeur d'Alene, March 2026. Photo credit TODO.

### Video
- Hamlet "To be, or not to be" from the production recording — pending permission. Placeholder card until then.
- Self-taped contemporary monologue — TODO.

## Images
- Originals go in `photos-originals/` (git-ignored). Never commit originals.
- A script (`npm run images`) generates web versions into `src/assets/photos/<show>/` (e.g. 2000px long edge + 800px thumbs, WebP + JPEG fallback) using sharp.
- Photo metadata (file, alt text, caption, credit, featured flag, order) lives in `src/data/productions.ts`.
- Until real photos are in place, use neutral placeholders of the correct aspect ratio.
