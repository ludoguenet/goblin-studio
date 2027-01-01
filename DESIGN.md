# Goblin Studio — Graphic charter

The reference for every visual and copy decision on goblin-studio.com. Values here mirror `src/input.css` (`@theme` tokens and `@layer components`) and `index.html`. If you change one, change the other.

---

## 0. December 2026 redesign (supersedes older rules below where they conflict)

Inspired by a landing page made of rounded panels, an italic serif accent and playful stickers, adapted to Goblin.

**Colour.** Green `#9ef16e` stays the brand accent. Two secondary colours are added, **only** for stickers, the hero sparkle and dot, the À propos disc, the contact portrait, the blob row and every third project frame:

| Token | Hex | Role | Contrast with ink |
| --- | --- | --- | --- |
| Sun | `#ffd84d` | Stickers, decorative discs, contact portrait | 12.9 ✅ |
| Blush | `#ffb8d9` | Stickers, the "go." bubble | 11.1 ✅ |
| Card | `#ffffff` | Page background, cards on mist | 17.8 ✅ |
| Mist | `#efefe9` | Panels (Expertises, Méthode), chips | 15.4 ✅ |

**Type.** Space Grotesk and DM Mono stay. Eyebrows are DM Mono 11px uppercase, tracked 0.12em. Intro rows use the smaller `.section-title-sm`. **Instrument Serif italic** (`.serif-accent`) sets one phrase per title, never body text. Titles are now sentence case, not uppercase.

**Shapes.** Panels run almost edge to edge (`.panel-wrap`, 12px gutter, 8px on mobile), radius 32px (24px on mobile), content kept at 1160px inside. Cards 18–22px. Stickers are flat rectangles (4px radius); the FAQ questions are small white `.sticker-q`. Buttons, chips and socials are pills or circles. The nav is plain text links.

**Components.** `.panel` (+ `-mist`, `-ink`, `-goblin`, `-bleed`), `.panel-wrap`, `.badge`, `.sticker` (+ `-goblin`, `-sun`, `-blush`, `-ink`, `-sm`, `-float`, `-q`), `.float-card`, `.hero-actions` (dark button + underlined link), `.hero-facts` (3 facts under a hairline), `.shapes` (full-bleed row of SVG-masked screenshots: circle, clover, half disc, scallop, squircle, arch, blob), `.features`, `.app-window`, `.browser`, `.steps`, `.faq` (native `<details>`).

**Section rhythm.**

```
Header        white, plain text links (blurred on scroll)
Hero          white: badge + title + lead + button & "Voir les projets" link + 3 facts (24 h · FR · BE · Laravel) / mascot in front of a big green sun (circle), an ink sparkle top right, a small sun sparkle left, a blush dot bottom right
Métiers       white: small title + full-bleed blob row sitting on the next panel's top edge
Expertises    mist panel: four compact white cards (round green icon)
Avant / après white: text + WhatsApp button left, drag comparator right (messy spreadsheet → clean tool)
Projets       white: carousel, frames in green / mist / sun
À propos      ink panel: title, facts, then the app window cut by the panel bottom (+ stickers, sun disc)
YouTube       white: « Je code pour toi, je l'enseigne aux devs. » + green-dot list + « Voir la chaîne » / « S'abonner » / thumbnail player (green disc, sun + blush stickers, « Prof pour les devs » float card, play button on hover)
Méthode       mist panel: browser mock + four steps (last one ink)
FAQ           white: small white question stickers + accordion with plain chevrons
Contact       green panel: form card + round portrait
Footer        ink: links, socials, giant white "Goblin" wordmark, legal line under it
```

Motion stays subtle and is disabled under `prefers-reduced-motion` (stickers stop floating).

**Marketing blocks (Dec 2026, minimal, after William Eerhard's « Apply. » shot).** Soft and borderless: white or mist surfaces, 24–28px radius, soft shadows, flat colour dots and discs, never ink borders, offset shadows or hatching. `.hero-reassure` (two green check circles under the hero buttons), `.marquee` (light band between hairlines, grey project names and sectors, small green sparkles, edge fade, paused on hover), `.offers` / `.offer` (two white cards with a soft shadow in Expertises: warm-grey visual with a blush or sun disc and a borderless app window, list with line separators and round dots, CTA that opens WhatsApp), `.chips` (mist « Par secteur » pills under Projets, each opens WhatsApp prefilled), `.bento` (« Pourquoi moi »: big green tile + mist / pale sun `#fff4c7` / pale blush `#ffe6f1` tiles), `.cta-band` (plain green panel, huge title, WhatsApp + form buttons) before Contact, which is now `panel-mist`. No reviews and no prices on the page.

**Before / after comparator (Dec 2026, after ThinkUI and Impeccable).** `#avant-apres`, between Expertises and Projets. `.cmp[data-compare]` stacks two HTML views on the same 60px row pitch, so each messy row turns into its clean version under the line: `.cmp-before` (spreadsheet, DM Mono, pale blush error cells) is clipped at `--cut` over `.cmp-after` (tool, white rows, status pills). The control is a native `<input type="range">` covering the view, so mouse, touch and arrow keys all work. It sweeps from 92% to 50% once when first seen, never under reduced motion. The data is fictional and must stay labelled « Exemple illustratif ». Under 640px the team column is hidden.

**Title breaks and shapes (Dec 2026).** The `.serif-accent` inside a `.section-title` is inline-block, so the serif phrase moves to the next line in one piece. In the shapes row, light screenshots are multiplied over a goblin / mist / sun / blush tint, because white screenshots lost their shape on the white page. The four feature cards share the 1160px width of the offers above them.

**Chips on phones (≤640px).** The `.chips-label` takes its own line. Page links (`.chips-links`, « En détail ») become one white list card: 52px rows, hairlines, arrow on the right. Never let centred pills wrap on a phone.

**YouTube (Dec 2026).** The channel (youtube.com/@ludovicguenet) is the proof of skill: a `#youtube` section after À propos (`.yt`, `.yt-player`, `.yt-disc`), a nav and footer link, a red-dot « Je forme les devs sur YouTube » link in `.hero-reassure`, a « ▶ Prof sur YouTube » sticker on the À propos app window, and the channel in JSON-LD `sameAs`. The player image is `images/youtube/rust-ep1.webp` (960×540, from the latest thumbnail): swap it when a new series starts. No subscriber or view counts on the page.

**Service pages (Dec 2026, SEO).** Six landing pages (and their English twins, see Multilingual below), one per search intent: `/developpeur-laravel/`, `/application-metier-sur-mesure/`, `/developpement-api/`, `/refonte-maintenance-application-web/`, `/verification-application-ia/`, `/developpeur-web-normandie/`. They are **generated**: edit `src/pages/content.mjs` (copy, FAQ, examples) and run `npm run build`, which runs `src/pages/build.mjs` (writes `<slug>/index.html` and `sitemap.xml`) then Tailwind. Never edit the generated `index.html` files by hand. The header, footer, WhatsApp widget and head assets are read from the home `index.html`, with `#anchors` rewritten to `/#anchors`, so change them there. Shared JS lives in `js/site.js` (null-safe for pages without carousel or form). Page blocks: `.page-hero` (crumbs, title, app window on a green / sun / blush disc, two stickers), `features`, `split` (text + tinted list card), `bento`, `cases` (always with the « réalisés en entreprise avant Goblin Studio » note), `steps` (a page can pass its own title, lead and items), `.yt-band` (a page can point to one video with `yt`), FAQ (also FAQPage JSON-LD), `.related` links, CTA band. Each page has Service + BreadcrumbList + FAQPage JSON-LD. The home links to them from the Expertises « En détail » chips and the footer « Services » column. Copy rules: « tu », no em dash in body text, no invented figures, reviews or clients.

**Motion pass (Dec 2026, CSS only, no library).** All of it sits in `@media (prefers-reduced-motion: no-preference)` near the end of `src/input.css`. (1) Cross-document view transitions: `@view-transition { navigation: auto; }`, a 320ms root cross-fade, and `.site-header` keeps its place (`view-transition-name: site-header`). (2) Staggered cards: on `.offers`, `.features`, `.bento` and `.steps` with `.fade-up`, the container stays still and its children rise in one after another (`card-rise`, 90ms apart, using `translate` so the hover `transform` still works). (3) Sticker parallax: stickers in `.app-stage`, `.yt-visual` and `.faq-head` drift ±22px (even ones −14px) with `animation-timeline: view()`, layered on `sticker-bob`, only where the browser supports it. (4) Highlight: the `.serif-accent` of every `.section-title` gets a flat green highlighter band behind its lower half (`::after`, 0.4em tall, tilted −1°, 40% opacity on ink panels) that sweeps in left to right when its `.fade-up` block appears. When the phrase wraps, `js/site.js` fits the band to the last line. It shows straight away without JS or under reduced motion. (A curly, then a straight underline were tried first; Ludo preferred the highlighter.)

**Micro-interactions (Dec 2026).** WhatsApp panel, first open per page: a `.wa-typing` bubble (three bouncing dots, 900ms) comes before the greeting, then `.wa-bubble` and `.wa-chips` pop in (`.wa.is-typing` / `.is-typed`, set by `js/site.js`; skipped under reduced motion). Contact form button: `.is-sending` hides the label and shows a spinner (ink ring with a green arc), `.is-sent` turns the button green with an ink check that draws in, for 2.6 s. The `#form-status` text stays the accessible message.

**Polish pass 2 (Dec 2026).** Paper grain (inline SVG `feTurbulence`) on `.panel-goblin`, `.cta-band`, `.panel-ink` and the footer: dark specks on green, light specks on ink, kept very faint. The hero mascot leans toward the cursor (`--mx` / `--mr` from `js/site.js`, ±10px and ±3°, pointer devices only) and hops when clicked. The projects cursor is a blush sticker (frames are green, mist or sun, so never green): « Voir le site ↗ » over a card, « Glisser » while dragging. Each project gets an ink « Livré » stamp (« Shipped » on `/en/`) that lands once when the slide is 60% in view. The before / after comparator has `.cmp-tabs` (Planning / Devis): each example is a `data-cmp-set` pair of views with the same row count, switching replays the sweep; new French strings need their pairs in `home.en.mjs`. The WhatsApp typing dots sit over the greeting's place so the panel opens at full size.

**WhatsApp chat.** `.wa` widget fixed bottom right (the back-to-top button sits above it): ink launcher with a green glyph and a green badge, a teaser pill once per visit after 4 s, and a borderless panel with a soft shadow (green header with the mascot avatar, « Réponse sous 24 h », warm-grey body, greeting bubble, quick-reply chips, textarea, « Continuer sur WhatsApp » → `wa.me/33642498653?text=…`, link to the form). On mobile the panel is a bottom sheet. Any element with `data-wa-open` (and optional `data-wa-topic`) opens it. Escape / outside click close it.

**Sample report (Jan 2027).** The hero image of `/verification-application-ia/` and its English twin is a fictional report, always labelled « Exemple illustratif ». Source: `src/verification-report.html` (`?lang=en` for English), render command at the top of that file.

**Social card.** `images/social-card.png` (1200×630) is rendered from `src/social-card.html` with headless Chrome (command at the top of that file). It repeats the hero: white background, « Disponible dès maintenant » badge, the three-line title with the serif middle line, the green sun with the mascot and sparkles, a sun "PHP · Laravel" sticker and the "Codé avec du café" card. Bump `?v=` on `og:image` and `twitter:image` when it changes. The manifest's theme and background colours are white `#ffffff`, like the page and `theme-color`. Favicons: see « Logo: the grin » in 0b.

**Multilingual: French and English (Dec 2026).** French stays at the root and is the source. English lives under `/en/`, pitched to international remote clients ("based in Normandy, France, working remotely with teams in France, Belgium and beyond"; YouTube is noted as being in French). URL map: `/` ↔ `/en/`, `/developpeur-laravel/` ↔ `/en/laravel-developer/`, `/application-metier-sur-mesure/` ↔ `/en/custom-business-software/`, `/developpement-api/` ↔ `/en/api-development/`, `/refonte-maintenance-application-web/` ↔ `/en/web-app-redesign-maintenance/`, `/verification-application-ia/` ↔ `/en/ai-app-review/`, `/developpeur-web-normandie/` ↔ `/en/web-developer-normandy/`.
- **English home** `en/index.html` is **generated**: `npm run build` applies the `[french, english]` pairs of `src/i18n/home.en.mjs` to `index.html`. Never edit `en/index.html`. When you change French copy on the home, update its pair: the build fails if a French string is no longer found, and if French words or accents are left on any English page (proper nouns are allowed in `ALLOWED` in `build.mjs`). Service-page links and the switcher are rewritten by the build, not the map.
- **English service pages** come from `src/pages/content.en.mjs`; each page names its French twin in `fr`. Interface strings of the page template (breadcrumb, steps, CTA…) live in `UI` in `build.mjs`.
- **Switcher**: `.lang-switch`, a mist pill in DM Mono 11px uppercase (0.12em), the current language as an ink pill; `.lang-switch-dark` in the footer legal line. It sits in `.nav-end` with the header CTA and burger, visible at every width, and always links to the page's twin. No redirects and no language detection.
- **SEO**: every page has `hreflang` fr / en / x-default (→ French), `og:locale` + `og:locale:alternate`, `inLanguage` in JSON-LD; `sitemap.xml` lists both languages with `xhtml:link` alternates.
- **JS**: `js/site.js` picks its strings (menu label, WhatsApp default message, form states) from `<html lang>`. The contact form sends a hidden `langue` field (fr / en).
- **English copy rules**: "you", US spelling, direct and a little mischievous, no "!", no em dash in body text, no invented figures, reviews or clients. Phone shown as +33 6 42 49 86 53.
- **English social card**: `images/social-card-en.png`, rendered from `src/social-card.en.html` (command at the top of that file; the title is 100px because it is one line shorter). Bump its `?v=` in `home.en.mjs` and `UI.en.card` in `build.mjs`.

---

## 0b. Unslop pass (December 2026, supersedes section 0 and everything below where they conflict)

From the « How to unslop your UI, part 1 » tips. The rule behind it: say each thing once, and decorate only what is exceptional.

- **Serif accent and highlighter**: hero, comparator and contact titles on the home; hero and final CTA on service pages. Every other title is plain and descriptive (« Ce que je construis », « Comment ça se passe », « Questions fréquentes »).
- **No eyebrow above a title.** `.eyebrow` stays only where it is the heading itself (« Voir aussi »).
- **Stickers**: only « Avant » / « Après » on the comparator. No « Livré » stamp, no floating stickers, no floating cards. The one badge is the availability status in the hero (« Basé en Normandie » on the Normandy page).
- **Numbers** only on real sequences: the four steps (`.step-num`) and the carousel counter. Not on bento cards, menu links or projects.
- **Removed from the home**: hero facts and café card, scrolling band, the four Expertises cards, « Par secteur » chips, À propos facts, the fake browser in Méthode, the CTA band (service pages keep theirs, they have no form).
- **« Pourquoi moi »** has three cards (`.bento-3`). « Réponse sous 24 h » appears in the hero, the contact text and the WhatsApp header, nowhere else on the home.
- **Buttons say what they open**: « Écrire sur WhatsApp » (with the glyph) opens the chat, « Parlons de ton projet » goes to the form.
- **À propos** speaks as « je », like the rest of the site.
- **Whole cards are links**: service page cases (when the site is public) and the YouTube band, through a stretched `::after`.
- **`.chip`** exists twice: link chips are scoped to `.chips`, the contact form owns the bare `.chip`.
- The social cards (`src/social-card*.html`) were not changed and still show the older sticker and café card.

**Logo: the grin (December 2026).** A flat half disc (the mouth) with one off-centre fang, next to « Goblin » in ink and « Studio » in grayish. It replaces the mascot in the header mark, favicons, app icons and the social card brand line. The mascot stays in the hero, the contact portrait and the WhatsApp header, where it stands for Ludo.
- **Geometry** (viewBox 100 × 50): mouth `M0 0h100a50 50 0 0 1-100 0Z`, fang `M56 0h26L69 24.5Z`. Always flat side up: never tilt it, add eyes or a second fang.
- **Colours**: on white or mist, ink mouth and green fang (`images/logo/mark.svg`); on ink, green mouth and white fang (`mark-on-dark.svg`); on green, ink mouth and white fang (`mark-on-green.svg`).
- **Header**: `.nav-logo-mark`, inline SVG, 36px wide, no disc behind it.
- **Icons**: ink grin on a green square. `favicon.svg`, `favicon.ico` and the 16 / 32px PNGs have rounded corners and a larger fang so it stays readable. The Apple and Android icons are full bleed, with the grin at 64% of the width (maskable safe zone). Bump `?v=` on the icon links and in `site.webmanifest` when they change.

---

## 1. Brand in one line

| | |
| --- | --- |
| **Product** | An independent developer in Normandy who designs and builds custom web apps, business tools and APIs in PHP / Laravel for companies in France and Belgium |
| **Character** | Direct, crafted, a little mischievous |
| **World** | The workshop: paper, ink and the terminal |
| **Signature** | The tilted green highlighter (`.accent-block`) on one key phrase |
| **Hero moment** | Ludo's avatar standing in a green arch, head breaking out over the top |

Everything around the avatar stays quiet; it carries no caption. Colour and craft go into a few moments (the arch, the portfolio screenshots, the contact block), never into the chrome.

---

## 2. Colour

### Tokens

| Token | Hex | CSS variable | Role |
| --- | --- | --- | --- |
| Ink | `#171815` | `--color-ink` | Primary text, dark sections, primary button |
| Paper | `#f5f5f0` | `--color-paper` | Page background, text on dark |
| Mist | `#ebebe4` | `--color-mist` | Alternate section background (Projets), hover surface |
| Line | `#deded6` | `--color-line` | Hairlines and borders on paper |
| Grayish | `#696a62` | `--color-grayish` | Secondary text, meta, muted icons |
| Goblin | `#9ef16e` | `--color-goblin` | The single accent |
| Goblin deep | `#4f9a2c` | `--color-goblin-deep` | Live status dots and thin lines only, never text |
| White | `#ffffff` | — | Form inputs and screenshot backgrounds only |
| Frame | `#dcdcd3` | — | Neutral frame behind portfolio screenshots |

**On dark (ink) surfaces** text uses paper at fixed opacities: 100% primary, 70% body, 60% eyebrow, 50% muted / second half of a title, 25% wordmark "STUDIO", 10% hairlines.

### Contrast (WCAG, computed)

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink on paper | 16.3 | ✅ all text |
| Grayish on paper | 5.0 | ✅ secondary text |
| Grayish on mist | 4.57 | ✅ secondary text (minimum, don't go lighter) |
| Grayish on white | 5.47 | ✅ placeholders |
| Ink on goblin | 12.96 | ✅ all text in the contact block |
| Ink 70% on goblin | 5.67 | ✅ labels in the contact block |
| Goblin on ink | 12.96 | ✅ highlighter text, final method card number |
| Paper 70% on ink | 8.45 | ✅ body on dark |
| Paper 50% on ink | 4.88 | ✅ muted on dark (minimum) |
| Goblin deep on paper | 3.21 | ❌ not for text, use for dots and lines only |

### Rules

- **One accent.** Green appears only on: the hero disc, the highlighter (max twice per page), the contact section background, the number and deliverable of the final method card, and live status dots.
- Never on borders, icons, hover states of body links, or decorative shapes.
- **No** gradients between hues, glows, coloured shadows, blurred blobs, film grain or neon borders.
- Hairlines are `--color-line` on paper, `ink / 6–20%` inside components, `paper / 10%` on dark.

### Section background rhythm

```
Header        paper (95% + blur, sticky)
Hero          paper  → fills the first screen
01 Approche   paper
02 Projets    mist
03 Expertises paper
04 À propos   ink
05 Méthode    paper
06 Contact    goblin
Footer        ink
```

Never put two dark or two green sections next to each other.

---

## 3. Typography

### Families

| Family | Weights | Use |
| --- | --- | --- |
| **Space Grotesk** | 400, 500, 600 | Everything: headlines, body, buttons |
| **DM Mono** | 400, 500 | Eyebrows, meta, tags, numbers, labels on dark |

Loaded from Google Fonts with `display=swap`. Don't load 700 or heavier.

### Scale

| Role | Class | Size | Line height | Tracking | Weight |
| --- | --- | --- | --- | --- | --- |
| Hero baseline | `.hero-title` | `clamp(3.25rem, 8vw, 8.25rem)` · mobile `clamp(2.75rem, 13vw, 6rem)` | 0.88 | −0.06em | 600, uppercase |
| Footer wordmark | `.footer-wordmark` | `clamp(3rem, (100vw − 48px) / 6.3, 196px)` | 0.9 | −0.05em | 600, uppercase |
| About statement | `.about-statement` | `clamp(2rem, 4.4vw, 3.75rem)` | 1.3 | −0.03em | 500 |
| Section title | `.section-title` | 48px · ≥768px 64px | 1 | −0.04em | 600 |
| Approche pain row | `.pain-from` / `.pain-to` | `clamp(1.25rem, 2.2vw, 1.75rem)` | 1.25 | −0.02em | 400 / 500 |
| Contact email | `.contact-email` | `clamp(1.5rem, 2.6vw, 2.25rem)` | 1.15 | −0.03em | 500 |
| Form sentence | `.mad-line` | 24px · ≥640px 28px | 1.6 | −0.02em | 500 |
| Service title (h3) | utility | 30px · ≥768px 36px | 1.25 | tight | 500 |
| Card title (h3) | utility | 24px | 1.33 | 0 | 500 |
| Step / form title | utility | 20px | 1.4 | 0 | 500 |
| Lead paragraph | utility | 18–20px | 1.625 | 0 | 400 |
| Body | default | 16px | 1.625 | 0 | 400 |
| Small / button | utility | 14px | 20px | 0 | 400–500 |
| Eyebrow, meta, tags | `.eyebrow`, `font-mono text-xs` | 12px | 16px | 0 | 400 |

### Rules

- **Hierarchy comes from size and colour, not weight.** A title's second half goes grey (`text-grayish`, or `paper/50` on dark).
- **Sentence case** everywhere. Uppercase is reserved for the hero baseline and the footer wordmark.
- No tracked uppercase labels, no text under 11px.
- **Negative tracking only at 24px and above.**
- Numbers use `tabular-nums` (phone, SIRET, step numbers).
- No italic for emphasis. Use `<strong class="font-medium text-ink">` inside grey text.
- No trailing period on labels, buttons, titles or captions. Full sentences in paragraphs keep theirs.
- French typography: non-breaking space before `? : ; »` and after `«`. Use a non-breaking hyphen (U+2011) in display text where a word must not split ("copiée‑collée").

---

## 4. Spacing and layout

- **4px grid.** Every margin, padding, gap and fixed height is a multiple of 4. A 2px step is only for nudges inside small controls.
- **Container:** `.container-site` = `min(1240px, 100% − 48px)`, or `100% − 32px` under 768px.
- **Header:** 76px, sticky, transparent at the top, `paper/88` + blur + soft shadow once scrolled. No border.
- **Section padding:** `py-28 md:py-36` (112 / 144px). Mist and green sections use `py-24 md:py-32`. The tech strip uses `py-6`.
- **Inside a section:**
  - eyebrow → title: 24px (`mt-6`)
  - title → body: 32–40px
  - header block → content: 64px (`mt-16`)
- **Breakpoints:** 480 (small phone tweaks) · 640 (`sm`) · 768 (`md`) · 1024 (`lg`, hero stacks).

### Layout patterns

| Pattern | Where | Rule |
| --- | --- | --- |
| Split header | Projets, Expertises | Eyebrow + title left, intro paragraph right (`md:justify-self-end`, `max-w-sm`), aligned on the bottom |
| Wide statement | À propos | Title or quote up to 1040–1160px wide, a hairline under it, then a 2-column row |
| Carousel | Projets | One large slide at a time, the next one peeking, controls below |
| Centered | Méthode header only | Centred titles only for one or two short lines |

Never repeat the same layout in two consecutive sections.

---

## 5. Shape and depth

- **Square corners** for all brand UI: buttons, form, cards, tiles, inputs.
- **Radius only where it means something:**
  - the hero disc and its orbit rings (perfect circles)
  - the 40px project arrow ring
  - the 8px status dots
- **Depth comes from surface steps and hairlines.** The only shadow is on portfolio screenshots: `0 0 0 1px ink/8%, 0 8px 24px −12px ink/25%`.
- No offset "brutalist" shadows, no glass, no inner glows.

---

## 6. Components

### Header and navigation — `.site-header`
- Sticky, 76px tall (8px top + 60px bar + 8px bottom). **No border.** Transparent at the top of the page. After 24px of scroll it turns `paper/88` with a 14px blur and a soft shadow (`.is-scrolled`).
- Logo: the grin mark (36px wide, see 0b) + `Goblin` in ink + `Studio` in grayish, 18px/600, tracking −0.02em.
- **Segmented links (`.nav-links`):** the four links sit in a mist band with 4px padding. Each link is 36px tall, 16px padding, grayish → ink on hover or when current.
  - A white chip (`.nav-indicator`, soft shadow) slides behind the hovered link (380ms) and rests on the current section, tracked with an IntersectionObserver on the section ids. It's hidden near the top of the page.
- Right: `.btn.btn-dark.btn-sm` « Parlons de ton projet ».
- Under 768px: a 48px ink square burger (two lines that cross into an ×) opens `.mobile-menu`, a paper panel below the bar with big numbered links (01–04) and the dark button. Esc and link clicks close it.

### Buttons — `.btn` (three hover motions)
- Pill, 52px tall (42px for `.btn-sm`), 14px/500. Press: scale 0.98. Hover and `:focus-visible` behave the same.
- The arrow in `.btn-icon` is hidden in all three motions. Markup: `<span class="btn-label" data-label="…"><span>…</span></span><span class="btn-icon"><svg/></span>`. `data-label` must match the label.

| Motion | Class | Where | Hover | Inspired by (Dribbble) |
| --- | --- | --- | --- | --- |
| Text lift | `.btn` (default) | Nav, mobile menu, YouTube, WhatsApp, outline | Label blurs out upward, its twin rises from below, background turns goblin | Eduard Bodak, shot 25567767 |
| Raise | `+ .btn-raise` | Main CTA: home hero, service page heroes, « Parlons-en » | The ink face lifts 7px and shows a goblin layer under it; press pushes it back down | Liza Ivanova, shot 22637471 |
| Glow | `+ .btn-glow` | Offers, contact form submit | Goblin opens from the pointer and a pale light follows it (`--mx` / `--my`, set in `site.js`); centred on keyboard focus | Karen Abbasi, shot 26530997 |

- Colours: `.btn-dark` (ink, goblin fill), `.btn-outline` (transparent, ink border), `.btn-light` on dark (transparent, paper fill).
- The submit button's label is changed through `setBtnLabel()` so the structure survives « Envoi en cours… ».
- Max **one primary + one secondary** action per block.

### Eyebrow — `.eyebrow`
Format: `NN · Label` (`03 · Expertises`). DM Mono 12/16, grayish (paper/60 on dark, ink on green). Sections are numbered in order.

### Section title — `.section-title`
Two halves: the first in the text colour, the second muted. `Ce que je <span class="text-grayish">construis</span>`.

### Signature highlighter — `.accent-block`
Goblin background, padding `0 .13em .05em`, `rotate(-1deg)`, `white-space: nowrap`. The `.accent-block-ink` variant (ink bg, goblin text) is for green sections. **Max two per page**: hero « Du concret. » and contact « Parlons-en ».

### Hero — `.hero`, `.hero-arch`, `.orbit`
- **Composition (≥1024px):** grid `minmax(0, 1fr) auto` with a 32px gap. The copy (eyebrow directly above the title) and the visual are both **vertically centred** in the hero. There is no bottom line. Title `clamp(3.25rem, min(6.6vw, 11svh), 7.25rem)`; the « / Studio indépendant en Normandie » half of the eyebrow shows from 1280px.
- **Fits the screen:** header (76px) + hero = exactly `100svh` on every screen. Desktop: the hero has `min-height: calc(100svh - 76px)`, and the visual box height `--ah` = `clamp(380px, (100svh − 76px − 2 × padding) × 0.74, 620px)` (width 0.7 × `--ah`).  Stacked (<1024px): the visual fills the `1fr` row left under the copy (min 200px, max 500px), and its parts use `cqh` units. 
- **Green disc:** a goblin circle, 72% of the box height, centred at (50%, 42%). The avatar (56.7% of the box height wide, bottom-anchored) breaks out over the top of the disc. Its bottom fades into the paper (mask from 78% to 99%), so the waist cut dissolves into the hero's bottom line instead of ending in a hard edge.
- **Orbit rings:** an SVG with two dashed circles (r 49 / 38 in a 100 viewBox), sized at 180% of the box width (`aspect-ratio: 1`), sharing the disc's centre. Stroke ink/12, dash 3 5, non-scaling.
- **Tech badges (`.orbit-badge`):** the 7 technologies (PHP, Laravel, Vue.js, Nuxt, Tailwind CSS, MySQL, API REST), each placed **on** a ring via `--x` / `--y` computed from ring radius and angle. Each is a 52px paper circle (40px when stacked) with a 1px ink/12 border, a soft shadow and a 24px Simple Icons logo.
  - Hover or focus: ink fill, goblin logo, and an ink label above « Laravel · Framework ».
  - They pop in once (scale 0.6 → 1, 450ms, 70ms apart, starting at 900ms). No loop.
- `<main>` uses `overflow-x: clip`, so badges near the edge never create a horizontal scroll.
- **Orbit scale `--k`:** the rings and badge positions shrink together around the disc centre so badges never touch the copy or leave the screen: 0.9 (≥1440px), 0.8 (1200–1439), 0.74 (1024–1199), 0.72 (stacked, <1024). Checked at 375, 390, 768, 1024, 1100, 1200, 1280, 1366, 1440, 1920 and 2560px.

### Project card — `.project`
- `.project-visual`: `#dcdcd3` frame, 288px (392px ≥768). Padding 24 (32 ≥768), no bottom padding. The screenshot is top-cropped on white with the screenshot shadow. Hover: the image rises 4px over 400ms.
- `.project-wide`: spans both columns, 520px tall, padding 48/64.
- `.project-meta`:
  - Mono 12 meta line `01 · Plateforme` (number in ink).
  - h3 24/500, description 14 grayish.
  - Bottom hairline `#cbcbc2`.
- `.project-arrow`: a 40px ring (1px ink/20%) holding a 16px ↗. When you hover the card, the ring fills ink with a paper arrow.

### Service index — `.svc`, `.svc-tab`, `.svc-panel`
- **≥1024px:** grid `1.1fr 1fr`, 64px column gap.
  - Left: four `<button class="svc-tab">` rows (grid `48px 1fr 8px`, 32px vertical padding, hairlines). Inactive rows are grayish; the active row is ink with an 8px goblin-deep dot.
  - Right: every `.svc-panel` sits in the same cell (`grid-row: 1 / span 4`), sticky at `top: 112px`. Only `.is-active` is visible (opacity 180ms).
- Hover, focus or click activates a row. Hover and focus only count on wide hover-capable screens.
- **<1024px:** an accordion. The panel opens inline under its row (padding-left 64, 0 under 640px), and a tap switches rows.
- **Artifacts** (`.svc-art`, 320px tall, 240px under 640px):
  - `.svc-art-shot`: a portfolio screenshot in the `#dcdcd3` frame.
  - `.svc-art-code`: an ink card with an endpoint bar and the status in goblin, a JSON body in mono 13/24 (keys at paper/60, strings in goblin).
  - `.svc-art-bars`: before/after bars on mist; "Avant" in grayish, "Après" in ink. No numbers until real ones are confirmed.
  - `.svc-art-flow`: three paper nodes joined by 1px ink lines, the last one goblin. It stacks vertically under 640px.
- ARIA: each tab has `aria-expanded` and `aria-controls`; each panel is `role="region"` with `aria-labelledby`.

### About — facts
`.fact-cell`: a paper/10 top hairline, 20px top padding, mono 12 label at paper/50, value 18/28. See « About statement » below for the headline.

### Method cards — `.stack`, `.stack-card`
- Four cards in a column, 24px apart. Each one is `position: sticky` at `top: 112px + i × 24px`, so they pile up as you scroll. There is no JS and nothing loops.
- Card: grid `200px 1fr 280px`, 40px gap, padding 40, min height 320, a 1px ink/12 border, and a soft upward shadow so it reads as a sheet on top of the previous one.
- Backgrounds step darker toward launch: `#fbfbf8` → mist → `#e2e2da` → **ink**. The final card is ink with a goblin number and a goblin « Tu reçois » box. Ink rather than goblin because the contact section below is already green.
- Content:
  - Number in Space Grotesk 600 at 128px, −0.06em.
  - Mono « Étape N sur 4 ».
  - Title 36/500.
  - Text grayish, max 400px.
  - The `.stack-get` box: paper, 1px border, padding 20, mono label, deliverable at 18/500, aligned to the bottom.
- ≤1023px: grid `120px 1fr`, number 88px, the box moves under the text.
- ≤640px: one column, padding 24, number 64px, title 28px, sticky offsets `96px + i × 16px`.

### Footer socials — `.footer-social`
A « Retrouve-moi » row in the footer: 40px squares, 1px paper/15 border, 16px icons at paper/80 (24px for Fiverr, whose icon is a wordmark). Hover: paper background, ink icon. Each has an `aria-label`.

### Contact — left column
Eyebrow, title (« Un projet / en tête ? / Parlons-en » with the ink highlighter), one line « Je te réponds sous 24 heures. Tu préfères écrire directement ? », then:
- `.contact-email`: inline-flex, `clamp(1.5rem, 2.6vw, 2.25rem)`/500, a 2px ink underline 8px below, a ↗ at 0.6em. Hover: the underline turns paper.
- The phone as a quiet mono 14 link at ink/70.

Grid `0.8fr 1.2fr` on desktop, so the form is the main element.

### Sentence form — `.mad-form`
The form reads like a message to Ludo:

> Bonjour Ludo, je m'appelle **[ton nom]** et je voudrais te parler de :
> `[Un site sur mesure] [Une application métier] [Une API] [Une refonte] [Autre chose]`
> Tu peux me répondre à **[toi@email.com]**.
> *Quelques mots sur ton projet (facultatif)*

- Card: paper on goblin, padding 32 (48 ≥640), no border or shadow.
- `.mad-line`: 24/28px, weight 500.
- `.mad-input`: inline, transparent, inherits the sentence type, with a 2px ink/25 underline. Hover ink/50, focus ink (the underline is the focus cue). Each input has a visually hidden `<label>`.
- `.chip`: radio inputs (`name="projet"`, required) inside a `<fieldset>` with a hidden legend. Square, 1px ink/20 border, padding 8/14, 15px. Hover: ink border. Checked: ink fill, paper text. Keyboard focus: a 2px ink outline.
- `.mad-textarea`: full width, underline only, 16/24, optional.
- Footer row: the privacy line (12px grayish, max 260px) on the left, the `.btn-dark` « Envoyer le message » on the right. Status message below, left-aligned, ink (red-700 on error).
- Fields sent to Formspree: `name`, `email`, `projet`, `message`. There is no phone field.
- **Letter effect (`.letter`):**
  - The form is the top sheet of a small paper stack. Two `::before` / `::after` sheets (`#e2e2da` and mist, 1px ink/10 border) sit behind it at −2.5° and +1.5°, and the form has a soft neutral shadow.
  - When the form has focus (`:focus-within`), the sheets fan out to −4.5° and +3°, and the form lifts 6px over 400ms.
  - **Stamp (`.letter-stamp`):** a 112px ink circle (88px on mobile) over the top-right corner, with « Réponse sous 24 h · Goblin Studio · » in mono 12 on a circular path and a goblin ↗ in the centre. It rests at −12° and turns to 108° on focus, once, over 600ms. The arrow counter-rotates so it always points ↗. It's decorative (`aria-hidden`) and never loops.
- The sentence fields opt out of the global focus outline: their underline turning ink is the focus cue.

### Footer — `.footer-wordmark`
- Tagline left, nav right (14px, paper/70, hover goblin), then the legal row (mono 12, paper/50).
- Last, `GOBLIN` + `STUDIO` (paper/25), `aria-hidden`, sized to the container width, `margin-bottom: −0.1em`. The footer has `overflow: hidden`, so the bottom of the letters is cut by the page edge.

### Hero motion
- **Headline reveal:** each line is wrapped in `.hl` (overflow hidden) > `.hl-in`, which rises from `translateY(105%)` over 700ms, staggered 90ms. Once, on load. `.hl` carries `padding-top: .14em` (cancelled by a negative margin) so accents like the É of « IDÉES » are not clipped by the 0.88 line height.
- **Highlighter sweep:** `.accent-swipe::before` (goblin) scales from 0 to 1 on X, left to right, 500ms after a 650ms delay.
- **Cursor sway:** the avatar tilts toward the pointer by at most ±2°, pivoting on its waist (`rotate: var(--pr)`, origin at the bottom centre), so the cut stays planted on the strip. There is no translation, and the outline stays still. Eased with a lerp (8% per frame) that stops once settled. Only with `pointer: fine` and without reduced motion; it returns to 0 on pointer leave.

### Approche — `.pain-list`
- Split header « Tu te reconnais ? ».
- Three `.pain-row`s (grid `1fr 40px 1fr`, 32px padding, hairlines):
  - the old problem in grayish, struck through by a 2px ink/55 line (`<s>` with a background gradient, drawn left to right over 700ms when the list is revealed, rows 150ms apart)
  - an ink ring with a goblin →
  - the replacement at 500 weight, with a mono 12 service tag
- Ends with `.pain-cta`: a mist band with one sentence and the `.btn-dark` « Parlons de ton idée ».
- Mobile: the rows stack and the arrow points down.

### Projects carousel — `.carousel`
- `.car-track`: horizontal `scroll-snap-type: x mandatory`, hidden scrollbar, 24px gap, `cursor: grab`. Slides `.car-slide.project` take 72% of the width (86% under 768px), so the next one peeks in. The visual is 480px tall (260px on mobile).
- `.car-nav` sits in the section header, under the intro: a mono counter « 01 / 06 » and two 48px square arrow buttons (40px on mobile; ink border; hover fills ink; disabled at 30%). There is no bar under the slides.
- `.car-cursor`: with a mouse, an 88px ink circle reading « Glisser » (mono 12, paper) follows the pointer over the track and replaces the native cursor. It fades in and scales from 0.4 to 1 (180ms), and shrinks to 0.8 while dragging.
- Input: arrows, native touch scroll, mouse drag (snap disabled while dragging, re-snaps on release, clicks suppressed after a drag), and the keyboard on the focused track. No autoplay.

### About statement — `.about-statement`
- One sentence at `clamp(2rem, 4.4vw, 3.75rem)`/1.3/500, with inline objects (`.inl`):
  - `.inl-chip`: mono, 1px paper/30 border (« PHP · Laravel », « ● Normandie » with a goblin dot)
  - `.inl-thumbs`: three overlapping, slightly rotated portfolio thumbnails
  - `.inl-bubble`: a paper speech bubble « On en parle ? »
- **Word reveal:** JS wraps the words in `.rw`. They go from paper/22 to paper as the statement scrolls through the viewport (colour only, 300ms). Skipped under reduced motion; without JS the text is fully visible.
- Below it, a hairline, then the 4 facts in one row (`.fact-grid-4`: 2 columns under 1024px, 1 under 640px) and the « Faire connaissance » button.

### Service index affordance
- A mono hint « Survole un service pour voir un exemple » (« Touche… » under 1024px) with a cursor icon sits above the list.
- Each row ends with a 40px `.svc-ring` arrow: outline when idle, ink border on hover, ink fill with a goblin arrow when active. The active row also gets a mist band (`::before`, extending 16px on each side).
- Each panel starts with a `.svc-caption`: « Exemple · 0N » plus the service name.

### Back to top — `.to-top`
- Fixed bottom-right (24px; 16px and 48px size on mobile). A 56px ink disc with a faint paper/20 edge so it reads on dark sections too, and a soft shadow.
- **Progress ring:** an SVG circle (`pathLength="100"`) in goblin over a paper/15 track. `stroke-dashoffset` follows how far down the page you are, so it doubles as a reading indicator.
- It appears (fade + 12px rise, 250ms) once you've scrolled past 80% of the hero, and hides again near the top.
- Hover: the ↑ slides out upward and a goblin ↑ slides in from below (300ms). Press: scale 0.95.
- Click: smooth scroll to the top (instant under reduced motion). `aria-label="Revenir en haut de la page"`.

### Focus
`:focus-visible` everywhere: a 2px ink outline, 3px offset. Never remove it.

---

## 7. Iconography

- **Line icons** (Lucide geometry), stroke **1.5**, round caps and joins, `currentColor`.
- Sizes: 16px inside buttons and rings, 20px standalone, 24px for brand logos.
- **↗ is the only directional motif** (↘ only on « Voir les projets », which scrolls down).
- Brand logos (GitHub, LinkedIn, X, TikTok, Bluesky, Threads, and the tech logos from Simple Icons) are filled and monochrome; Instagram is the line version.
- Icons take the colour of their text role (usually grayish) and never get their own colour.
- **No emoji, no ✳, no ♥, no decorative glyphs.**

---

## 8. Imagery

- **Avatar** (`images/avatar.webp`, 700 × 1177, transparent): used **once**, in front of the hero disc. Never duplicate it on the page; its only motion is the ±2° cursor sway.
- **Portfolio screenshots** (`images/portfolio/*.webp`, made from the `.png` sources with `cwebp -q 78 -resize 1600 0`, always with `width`/`height` on the `<img>`): real pages, top-cropped, `object-fit: cover`. No browser chrome or fake traffic-light dots.
- **Social card** (`images/social-card.png`, 1200 × 630) follows the same paper / ink / goblin palette.
- No stock photos, 3D blobs, gradients, AI-looking illustrations or text baked into images.

---

## 9. Motion

| Use | Duration | Property |
| --- | --- | --- |
| Hover, press, colour changes | 120–180ms | colour, background, border, transform |
| Nav underline | 180ms | transform (`scaleX`) |
| Scroll reveal (`.fade-up`) | 400ms, 12px rise | opacity, transform |
| Stagger between siblings | 60ms steps (`.stagger-1…3`) | delay |
| Hero avatar entrance | 400ms, 12px rise, once | opacity, transform |
| Hero headline lines | 700ms, 90ms stagger, once | transform |
| Highlighter sweep | 500ms, once | transform (`scaleX`) |
| Avatar cursor sway | eased follow, ±2° | rotate |
| Approche strike lines | 700ms, 150ms stagger, once | background-size |
| About word reveal | 300ms per word, scroll-driven | colour |
| Carousel drag cursor | 180ms | opacity, transform |
| Back-to-top reveal / arrow swap | 250ms / 300ms | opacity, transform |

- **One easing:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`.
- Animate only transform, opacity and colours. Never width, height, top, left, margins or padding.
- **No loops**: no marquee, no floating, no pulsing, no parallax.
- `prefers-reduced-motion: reduce` kills durations and shows `.fade-up` content immediately.
- Scroll reveal is progressive: without JS (`html:not(.js)`) everything is visible.

---

## 10. Voice and copy

- **French, tutoiement**, short and concrete. Say what is built and for whom.
- **No exclamation marks** and no hype words (révolutionnaire, magique, booster, seamless…).
- **No unverifiable claims.** Confirmed: reply within 24 hours, available for new projects.
- English slogans are out. Titles are French and specific: « Projets réalisés », « Ce que je construis ».
- Buttons are verbs: « Voir les projets », « Faire connaissance », « Envoyer le message ».
- Placeholders are realistic examples (« Camille Martin »), not instructions with an ellipsis.

| ❌ Don't | ✅ Do |
| --- | --- |
| Selected work. | Projets réalisés |
| GOT AN IDEA? LET'S BUILD. | Un projet en tête ? Parlons-en |
| Message envoyé ! | Message envoyé. Je te réponds sous 24 heures |
| STEP 01 | Étape 01 / 01 |
| Digital craftsmanship. | Développement web sur mesure en Normandie |

---

## 11. Accessibility checklist

- [ ] Every text pair meets the contrast table (≥ 4.5:1 for body)
- [ ] Visible `:focus-visible` on every interactive element
- [ ] `lang="fr"` on `<html>`, meaningful `alt` on content images, `alt=""` / `aria-hidden` on decoration (arch shapes, wordmark)
- [ ] No text under 11px; body at 16px
- [ ] Inline scripts pass a syntax check (a quote error once broke the whole page)
- [ ] Menu button exposes `aria-expanded` and closes on Esc
- [ ] Layout works at 390px with no horizontal scroll

---

## 12. Section briefs (implemented)

These briefs turned the three generic areas into the current layouts (see §6 for exact values). Items marked **⚠ confirm** shipped with placeholder wording and still need Ludo's validation.

### 12.1 Expertises: service index + live artifact

**Goal:** stop describing services and show proof of each one.

```
03 · Expertises
Ce que je construis                         Du développement technique…
────────────────────────────────────────┬───────────────────────────────
01  Développement web sur mesure   ●    │  ┌─────────────────────────┐
────────────────────────────────────────│  │  [portfolio screenshot] │
02  Backend & API                       │  │                         │
────────────────────────────────────────│  └─────────────────────────┘
03  Refonte & optimisation              │  PHP · Laravel · Vue.js
────────────────────────────────────────│  Sites web, plateformes…
04  Automatisation & outils métier      │
────────────────────────────────────────┴───────────────────────────────
```

- **Desktop:**
  - Left (≈55%): the four rows, number + h3 only.
  - The active row is in ink with a goblin-deep dot; the others are grayish.
  - Right (≈45%): a sticky panel (`top: 120px`) showing the artifact, description and tags of the hovered or focused row.
  - The panel crossfades over 180ms (opacity only).
  - Rows are `<button>`s with `aria-controls` / `aria-expanded`.
- **Artifacts, drawn in code with existing assets:**
  1. *Sur mesure*: a framed portfolio screenshot (reuse `.project-visual` styling and `jecherche.png`).
  2. *Backend & API*: a small dark card with a JSON response (mono 13/24, ink background, strings in goblin), with an endpoint line like `GET /api/biens?ville=Ath`.
  3. *Refonte*: a before / after pair of horizontal bars. **⚠ confirm:** real page weight or load time from a past project, or the bars stay unlabelled and qualitative.
  4. *Automatisation*: a three-node flow, `Formulaire → Laravel → Email`, as square nodes with 1px ink connectors. The final node is goblin.
- **Mobile:** an accordion. Tapping a row expands its artifact inline below it, and only one row is open at a time.
- **Reuses:** `.service-row` spacing, `.project-visual`, mono tags, hairlines.

### 12.2 Méthode: steps with what you receive (shipped as sticky stacking cards, see §6)

**Goal:** turn four abstract verbs into a promise of concrete deliverables.

```
05 · La méthode
Quatre étapes, sans surprise

 (01)───────────(02)───────────(03)───────────(●04)
 On échange     On réfléchit   On construit   On lance
 On parle de…   On définit…    Développement… Mise en prod…
 ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
 │Tu reçois │   │Tu reçois │   │Tu reçois │   │Tu reçois │
 │compte    │   │proposition│  │accès à la│   │mise en   │
 │rendu     │   │chiffrée  │   │préprod   │   │ligne +   │
 └──────────┘   └──────────┘   └──────────┘   │suivi     │
                                              └──────────┘
```

- Originally briefed as a timeline; replaced by sticky stacking cards after a Dribbble review.
- Add a **« Tu reçois »** card under each step: 1px line border, padding 16, mono 12 label « Tu reçois », 14/500 deliverable. The last card has an ink background with paper text, echoing the filled final stop.
- **⚠ confirm** the four deliverables. Proposed: compte rendu écrit · proposition chiffrée · accès à la préprod · mise en ligne + suivi.
- Optional: as the section scrolls into view, stops fill one after another (border colour + background, 180ms each, once). No looping.
- Mobile: the cards stack in one column and keep sticking.

### 12.3 Closing: merge Réseaux into Contact and the footer

**Goal:** one strong ending instead of two medium blocks.

- **Remove** the standalone `06 · On se retrouve` section. Contact becomes `06`.
- The contact block was later simplified into a sentence form (see §6). The « Après ton message » strip was dropped to cut information.
- **Footer gains « Retrouve-moi »**, a single row above the legal line: GitHub · LinkedIn · X · TikTok · Bluesky · Threads · Instagram, as 40px `.social-square` icons with labels for screen readers. It replaces the tiles.
- The giant wordmark stays as the last element.

---

## 13. Do and don't

| Do | Don't |
| --- | --- |
| One accent, used where it means something | Green borders, icons or decorations |
| Hairlines and surface steps for depth | Drop shadows, glows, glass |
| Sentence case, French, tu | Tracked uppercase labels, English slogans |
| Size and colour for hierarchy | 700+ weights, italic emphasis |
| Real screenshots and the avatar, once | Stock photos, 3D blobs, duplicated avatar |
| 4px grid, consistent rows | One-off values like `mt-[13px]` |
| Transform / opacity / colour motion | Loops, marquees, parallax, animated padding |
| A different layout per section | The same split layout three times in a row |
| Square UI, round only for arch / stops / rings | Pills everywhere |
| Claims Ludo has confirmed | « 10x plus rapide », « 100+ clients » |

---

*The audit behind this charter used the unslop method by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.*
