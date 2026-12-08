# ameliadash.com — notes for Claude

This is Amelia Dash's personal portfolio site. Amelia is not a developer: she asks
for changes in plain language ("add a new project", "change my phone number",
"swap the photo on the home page"). Make the change, keep the code tidy, and
explain what you changed in one or two plain sentences without jargon.

## How the site works

- Plain HTML, CSS and a little JavaScript. **No build step, no frameworks, no npm.**
- Hosted on Cloudflare Pages. Every push to the `main` branch on GitHub goes live
  automatically in about a minute.
- Each page is a folder with an `index.html`, so URLs stay clean:

| URL | File |
| --- | --- |
| `/` | `index.html` |
| `/projects/` | `projects/index.html` |
| `/projects/<slug>/` | `projects/<slug>/index.html` (one per case study) |
| `/off-the-clock/` | `off-the-clock/index.html` |
| `/contact/` | `contact/index.html` |
| `/notes/` | `notes/index.html` (demo only, see below) |
| missing pages | `404.html` |

## Demo-only (remove before the real launch)

This copy is a demo hosted on a `*.pages.dev` address. Before it becomes the real
ameliadash.com, remove all of the following:

- The `<meta name="robots" content="noindex, nofollow">` tag (and the comment above it)
  in **every** page's `<head>`, including `404.html`.
- The `robots.txt` file in the repo root (it blocks all search engines).
- The Notes page: delete the `notes/` folder and the `Notes` item in `SITE.nav` in
  `assets/js/site.js`.

- `.github/workflows/pages.yml`, which publishes this demo to GitHub Pages (it adds the
  repo name in front of every root-relative path at deploy time; the files themselves
  stay unchanged). Also turn off GitHub Pages in the repo settings.

Afterwards, search the repo for `DEMO ONLY` to make sure nothing is left.

## Shared pieces (edit once, every page updates)

`assets/js/site.js` builds the parts that appear on every page:

- `<site-header>`: logo, menu, LinkedIn icon, floating "Let's get in touch" button
- `<site-footer>`: the dark "Taking a product into a new category?" section and footer links
- The `SITE` object at the top holds the menu items, LinkedIn URL, **resume link**,
  footer call-to-action text and tagline. Change those there, not in each page.
- `data-badge` on an element is replaced by the rotating "Hire me" badge.
- `data-resume` on a link fills in the resume URL from `SITE.resume`.
- `data-reveal` on an element makes it fade in when scrolled into view.

## Styles

All styling is in `assets/css/main.css`, split into numbered sections (tokens,
components, home sections, inner pages). Colours, fonts, radii and spacing are CSS
variables at the top (`:root`). Reuse existing classes before adding new ones:

- Layout: `container`, `container--narrow`, `section`, `section--lavender`, `section--sky`, `grid-2`
- Components: `btn` (+ `btn--lavender`, `btn--small`), `card`, `pill`, `eyebrow`, `lead`, `muted`
- Case studies: `case-hero`, `case-meta`, `prose`, `callout` (+ `callout--pink`, `callout--butter`),
  `results`, `testimonial`, `related`

## Common tasks

**Add a new project / case study**
1. Copy an existing folder in `projects/` (for example `projects/zero-to-one/`) to a new
   folder named with a short lowercase slug, e.g. `projects/new-project-name/`.
2. Edit the copy's `<title>`, meta description and content.
3. Add a card for it in **both** `index.html` (Selected work) and `projects/index.html`.
   The cards are identical `<article class="card project-card">` blocks; increase the
   `--i` number by one for each card (it controls the stacking offset).
4. Optionally update the "Related Projects" blocks at the bottom of other case studies.

**Add or replace an image**
- Put images in `assets/img/`. Prefer `.webp`, about 1600px wide at most for large
  photos, 200px for small avatars. Use lowercase-with-dashes file names.
- Always write meaningful `alt` text for content images (empty `alt=""` only for decoration).
- If Amelia sends a photo, convert/resize it before adding it.

**Change contact details** → `contact/index.html` (the `contact-list`).

**Change the menu, resume link or footer text** → the `SITE` object in `assets/js/site.js`.

## Conventions

- Root-relative paths everywhere (`/assets/...`, `/projects/...`).
- Two-space indentation, lowercase file names, no inline styles unless it's a one-off spacing tweak.
- Keep the copy in Amelia's voice; don't rewrite her text unless asked.
- Check the page on a narrow (mobile) width as well as desktop after layout changes.
- Preview locally with `python3 -m http.server 8000` from the repo root, then open
  http://localhost:8000 (opening the HTML file directly won't load the shared header/footer paths correctly).

## Assets

- `assets/img/` photos and project images (webp), plus `logo.webp`, `favicon.png`, `og-image.jpg`
- `assets/icons/` hand-drawn style SVG icons and doodles used across the site
- `assets/fonts/uncut-sans-variable.woff2` — Uncut Sans (free, SIL Open Font License)
- Caveat (handwritten accent) and Inter load from Google Fonts in each page's `<head>`
