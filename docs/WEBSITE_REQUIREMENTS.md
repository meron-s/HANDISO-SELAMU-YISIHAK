# WEBSITE_REQUIREMENTS.md

**Project:** Personal website for Dr. Selamu Yisihak Handiso
**Companion file:** `CLIENT_PERSONAL_PROFILE.md` (the source of truth for facts, evidence tags, brand strategy and copy)
**Design reference:** Client-supplied long-page mockup ("inspiration design")
**Asset inputs:** Six client-prepared collections (01 to 06, Section 6)
**Version:** 1.0, 11 December 2026

---

## 0. Purpose and order of authority

This document tells the website-building agent **what to build, how it should look and behave, how to use the client's assets, and how to know it is finished.**

When sources disagree, follow this order:

1. **Safety and accuracy rules (Section 3 and 9):** never publish an unverified or conflicting claim, never present illustrative imagery as real.
2. **`CLIENT_PERSONAL_PROFILE.md`:** facts, evidence tags (✅ 🟡 🔴 ❓), copy bank.
3. **This document:** structure, design system, functionality, acceptance criteria.
4. **The mockup:** visual direction and layout. It is a _design_ reference, **not** a fact source (see Section 3).

---

## 1. Goals

| Priority  | Goal                                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Primary   | Establish Dr. Selamu as a credible authority in TVET, intelligent manufacturing and robotics, and China–Africa skills cooperation |
| Primary   | Make partnership, speaking and research enquiries easy                                                                            |
| Secondary | Support academic and fellowship applications (CV download, publications, credentials)                                             |
| Secondary | Showcase real evidence: awards, certificates, events, collaborations                                                              |

**Audiences:** government and policy bodies, development partners (UNIDO, CIDCA and similar), universities and journals, TVET institutions and industry, media and event organizers, students and early-career trainers.

**Design promise:** premium, modern, bright and technical, as in the mockup, with every claim backed by real evidence.

---

## 2. Reference design analysis (the mockup)

The mockup is a single long page. Reproduce its structure, layout language and polish. Section by section:

| #   | Section                                            | Layout and content in mockup                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Build notes                                                                                                                                                                                                              |
| --- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Header**                                         | Floating, rounded, translucent pill navigation: Home · About · Experience · Research · Achievements · Impact · Gallery · Contact. Gold underline marks the active item. Left: gear-shaped "HSY" monogram plus name wordmark. Right: navy "Let's Connect ↗" button                                                                                                                                                                                                                                                  | Sticky, blur backdrop, scroll-spy active state, collapses to a menu on mobile. Monogram must be an **original** mark made for the client (do not copy any partner logo)                                                  |
| 2   | **Hero**                                           | Pill chip "Ph.D. · Robotics Engineer · Educator · Researcher"; very large uppercase name (navy plus gold second line); teal-navy subhead "Advancing Robotics, Intelligent Manufacturing & TVET for a Skilled Africa"; short paragraph; gold "About Me →" and outline "Download CV ↓" buttons; four-item stat strip; right side: cut-out portrait over a light Addis Ababa skyline and a world-map line pattern, a robotic arm, and a floating quote card "Bridging Knowledge and Innovation for a Better Tomorrow" | Portrait must be a **real client photo** with the background removed. Skyline and robotics art are decorative and must be licensed or original. Quote card is a branding tagline, not a quotation attributed to a source |
| 3   | **About Me**                                       | Left: tilted rounded portrait of him speaking at a podium with a lanyard, circuit-line decoration. Middle: two short paragraphs plus "Learn More →". Right: glass info card with five rows (degree, CEO role, associate professor, location and partnerships, years)                                                                                                                                                                                                                                               | Use a real event photo from collection 03. Info-card values come from the verified profile (Section 3)                                                                                                                   |
| 4   | **Areas of Expertise**                             | Five outlined, glowing icon tiles: Robotics & Mechatronics · Intelligent Manufacturing · Computer-Aided Technologies (CAX) · AI & Automation · TVET & Skills Development; robot-arm line art at right                                                                                                                                                                                                                                                                                                              | Each tile links to a detail panel or the Experience page                                                                                                                                                                 |
| 5   | **Achievements & Highlights**                      | Gold-bordered card listing three highlights with medal and trophy icons. Right: large quote over a photo of a robot competition or training scene                                                                                                                                                                                                                                                                                                                                                                  | Highlights come from collection 05. Quote must be accurate and sourced (Section 3, item 8)                                                                                                                               |
| 6   | **Research & Contributions / China–Africa Impact** | Two side-by-side rounded cards over an Africa–China connection map with glowing arcs; each has a CTA button                                                                                                                                                                                                                                                                                                                                                                                                        | Map is a lightweight SVG with animated arcs                                                                                                                                                                              |
| 7   | **Gallery strip + CTA**                            | Four captioned image tiles; right block "Let's Work Together" with gold "Contact Me →"                                                                                                                                                                                                                                                                                                                                                                                                                             | Tiles use **real photos** from the collections, captioned honestly                                                                                                                                                       |
| 8   | **Footer**                                         | Social icons (LinkedIn, YouTube, ResearchGate, ORCID-style, X); centered tagline "Innovation · Education · Africa's Prosperity"; location "Addis Ababa, Ethiopia"                                                                                                                                                                                                                                                                                                                                                  | Show only social links the client actually owns                                                                                                                                                                          |

**Visual language observed:** airy white-to-pale-sky gradients; navy headings; gold accent for primary actions and highlights; frosted-glass cards with soft shadows and 16–24 px rounded corners; thin circuit-line and blueprint decorations; subtle glow on icons.

---

## 3. Content fidelity: what must change from the mockup

The mockup is a visual concept. Several elements conflict with the verified record or are illustrative. **The agent must apply every correction below.**

| #   | Mockup element                                                                                                                      | Problem                                                                                                                                                                                                                                                                         | Required handling                                                                                                                                                                                                                                                   |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | "18+ Years Experience" / "over 18 years of leadership"                                                                              | CV says 17; first role began Sept 2009; "leadership" for the full span is not supported                                                                                                                                                                                         | Use **"17+ years in education and training"** until the client confirms an exact figure. Do not claim 18                                                                                                                                                            |
| 2   | "Ph.D. in Engineering Education"                                                                                                    | Degree wording differs between CV and GFP page (Profile §14 #5)                                                                                                                                                                                                                 | Use **"Ph.D., Tianjin University of Technology and Education"** with the field as `[CONFIRM exact degree title]` until a diploma is checked                                                                                                                         |
| 3   | "Mechanical Engineer" (hero paragraph)                                                                                              | His Ph.D. is in mechanical design and manufacturing; B.Ed. is in mathematics and physics; the "Eng." title is unconfirmed (Profile §14 #18)                                                                                                                                     | Say "Mechanical design and manufacturing researcher" or "robotics engineer" (supported by "Robot R&D Engineer" role). Do not state "Mechanical Engineer" unless confirmed                                                                                           |
| 4   | "World Robot Contest **Gold Medalist**"                                                                                             | The award is a **team first place** at the 2021 World Robot Contest Championships, Industrial Robot Engineering Application and Innovation discipline (verified by certificate and independent coverage)                                                                        | Say **"2021 World Robot Contest Championships: First Place (Gold), Team Award"**. Never imply an individual world title                                                                                                                                             |
| 5   | "CEO, China-Africa-UNIDO CoE" and "Leading the China-Africa-UNIDO Center of Excellence for Engineering"                             | The China-Africa-UNIDO Center of Excellence (launched 4 Nov 2024) and the Center of Excellence for Engineering (CEE) are **different named entities**; the mockup merges them. His CEE CEO role is verified (April 2025 press); the UNIDO Center CEO role is client-stated only | Show **"CEO, Center of Excellence for Engineering (CEE), Federal TVET Institute"** as the verified role. Show the UNIDO Center title only after written confirmation. Until then label it `[CONFIRM]` in the build notes and **omit it from public pages**          |
| 6   | "Leadership in Luban Workshops: Promoting Skills & Industrialization in Africa" and "Leading … the Luban Workshops"                 | Verified: he completed the key-teacher EPIP training for the Ethiopian Luban Workshop and was part of its training team. "Leading" the workshops is not documented                                                                                                              | Use **"Key teacher and trainer, Ethiopia Luban Workshop / EPIP training"** unless the client proves a leadership post                                                                                                                                               |
| 7   | "Key Publication: Leader's Role and its Effect on Organizational Change (Zenodo, 2022)"                                             | The CV lists this paper on IJERT; a Zenodo 2022 record was **not** verified. Other IJERT papers (Nov 2020) are verified                                                                                                                                                         | Link to the verified IJERT paper pages (Profile §10). Show this paper only after the link, venue and year are verified                                                                                                                                              |
| 8   | Quote card: "Practical, high-end technology training sets the difference … you will practice immediately what you have learned."    | This is a reworded version of a speaker statement from an Africanews report (14 Mar 2023). Quotation marks must contain only the speaker's actual words                                                                                                                         | Either (a) quote a short, exact fragment (under 15 words) with outlet and date, or (b) write a paraphrase **without quotation marks** and cite the source. Do not display altered text as a direct quote                                                            |
| 9   | Hero portrait, podium photo, robot-competition photo, summit photo, "Doctoral Graduation Ceremony" photo, Federal TVET campus photo | These look like **illustrative or AI-generated images**. The graduation and summit scenes have no supporting evidence in the record                                                                                                                                             | **Do not copy any mockup photograph.** Use only real photos from the client's collections 01 to 06. If a tile has no real photo, drop the tile or use a neutral branded graphic labeled as an illustration                                                          |
| 10  | Name order "HANDISO SELAMU YISIHAK" and no "Dr."                                                                                    | Matches certificates and academic citations but differs from the CV and GFP display "Selamu Yisihak Handiso"; the title "Dr." is absent                                                                                                                                         | Client's visual choice is respected: use **"Dr. Handiso Selamu Yisihak"** in the hero **only if the client confirms**; otherwise use "Dr. Selamu Yisihak Handiso". In both cases add an "Also published as" line and metadata with all name variants (Profile §2.1) |
| 11  | "Associate Professor, FTVI"                                                                                                         | From the CV (client-stated); institution name varies (FTVETI / TVTI)                                                                                                                                                                                                            | Keep with the corrected, confirmed institution name `[CONFIRM]`                                                                                                                                                                                                     |
| 12  | Social icons (YouTube, ResearchGate, ORCID, X)                                                                                      | Only LinkedIn is known                                                                                                                                                                                                                                                          | Render an icon **only** when the client supplies a live URL                                                                                                                                                                                                         |
| 13  | Logos                                                                                                                               | The mockup carries none, but the client's cards use CIDCA, UNIDO and others                                                                                                                                                                                                     | **No third-party or government logos** without written permission                                                                                                                                                                                                   |

---

## 4. Information architecture

### 4.1 Navigation (keep the mockup's eight items)

`Home · About · Experience · Research · Achievements · Impact · Gallery · Contact` + CTA button **Let's Connect**.

### 4.2 How the client's six collections feed the site

| Client collection                   | Primary destination                         | Also feeds                                                       |
| ----------------------------------- | ------------------------------------------- | ---------------------------------------------------------------- |
| **01. Professional Profile**        | About, Experience (timeline, education)     | Home hero and info card, CV download, contact page, SEO metadata |
| **02. Teaching & Engineering**      | Experience (Teaching & Engineering section) | Home expertise tiles, Gallery                                    |
| **03. Conferences & Events**        | Research (Talks & Events section)           | Home about photo, Gallery                                        |
| **04. Certificates**                | Achievements (Certificates tab/section)     | About (credentials), Gallery                                     |
| **05. Awards & Achievements**       | Achievements (Awards section)               | Home highlights card, Gallery                                    |
| **06. International Collaboration** | Impact                                      | Home China–Africa card, Gallery                                  |

### 4.3 Sitemap

```
/                      Home
/about                 About (bio, values, education, credentials summary, download CV)
/experience            Career timeline · Teaching & Engineering · Expertise detail
/research              Research themes · Publications · Talks & Events · Editorial service
/achievements          Awards · Certificates · Training
/impact                Collaboration map · Programs & partners · Case summaries
/gallery               Filterable photo gallery (by collection)
/contact               Form · direct contacts · speaker kit request
/cv                    Redirect/link to the PDF download
/privacy               Privacy notice
/404
```

Optional later: `/blog` (migrate selected posts from the existing Wix blog), `/zh/` (Chinese) and `/am/` (Amharic) language versions.

---

## 5. Page specifications

For every page: breadcrumb or active nav state, one H1, meta title and description, social share image, last-updated date where relevant.

### 5.1 Home (mirrors the mockup)

Sections in order: Hero → About Me → Areas of Expertise → Achievements & Highlights → Research & Contributions + China–Africa Impact → Gallery strip + "Let's Work Together" CTA → Footer.

- **Hero stat strip (four items), corrected:** _17+ Years_ (education and training) · _2021 World Robot Contest Championships: First Place (Team)_ · _CEO, Center of Excellence for Engineering_ · _Associate Professor, Federal TVET Institute_ `[CONFIRM institution name]`.
- **About info card (five rows):** Ph.D. (Tianjin University of Technology and Education) · CEO, CEE · Associate Professor · Addis Ababa, Ethiopia · 17+ years.
- **Expertise tiles:** Robotics & Mechatronics; Intelligent Manufacturing; Computer-Aided Technologies (CAx); AI & Automation; TVET & Skills Development. Each 1 line + "Learn more" link.
- **Achievements card:** three highlights drawn from collection 05 (see 5.6), each linking to the Achievements page.
- **Quote block:** per Section 3 item 8.
- **Gallery strip:** four real photos, one per distinct collection where possible, each honestly captioned.

### 5.2 About

- Long bio (Profile §17.3), portrait, values (Practical learning · Partnership · Quality and standards · Inclusive skills · Evidence over hype), education cards, credentials summary (links to Achievements → Certificates), "Also published as" names, Download CV.
- **Source collection:** 01.

### 5.3 Experience

- **Career timeline** (vertical, responsive). Only 🟡/✅ entries approved by the client. Each entry: role, organization, years, 1 to 2 line summary, evidence badge if verified.
- **Teaching & Engineering** (collection 02): programs taught or delivered (Luban Workshop training, EPIP, PLC, sensors, mechatronics, industrial robotics), labs, curriculum work, supervision, engineering projects. Card layout: title, context, role, year, photo, outcome (only confirmed numbers).
- **Expertise detail:** the six pillars from Profile §7.

### 5.4 Research

- Research themes (Profile §17.5).
- **Publications:** table of verified items with title, venue, year, authors, DOI/URL, "Open" button. Hide unverified items. Add placeholders for Google Scholar/ORCID once available.
- **Talks & Events** (collection 03): chronological cards (date, event, city/country or online, topic, role: speaker/coordinator/attendee, photo, link). Past events only; each entry needs a date and event name.
- **Editorial and reviewer service:** show only after the journals' masthead pages confirm his roles.

### 5.5 Impact

- Interactive **Africa–China collaboration map** (SVG): nodes for Addis Ababa and Tianjin (plus other places only if supported by collection 06).
- **Programs and partners** from collection 06: Luban Workshop Ethiopia, EPIP, CEE, China-Africa-UNIDO Center of Excellence (as an institution; his role per Section 3), GFP International, other partners approved by the client.
- Each item: what it is, his role, dates, what changed (confirmed outcomes only), photo, source link.
- **Rule:** partner names appear as text unless logo permission is on file.

### 5.6 Achievements

- **Awards** (collection 05): lead with the WRCC 2021 team first place: certificate image, plain-language explanation, contest scale, link to independent coverage. Other awards only with evidence.
- **Certificates** (collection 04): grid of credential cards with thumbnail, title, issuer, date, hours or level, and a "View certificate" lightbox. Seed entry: EPIP Level 1 Key-Teacher training, 139 hours, certificate TUTE2021001, 9 July 2021.
- **Training:** module list for the EPIP certificate (Sensor Technology 20 h, Mechatronics 23 h, Industrial Control 30 h, Industrial Robot Technology 50 h, EPIP Methodology 6 h, assessment 10 h).
- ISO and similar items: list as "Professional training" (not "certified manager") until certificates are seen.

### 5.7 Gallery

- Masonry or uniform grid; filter chips for the six collections; lightbox with caption, date, place and credit; keyboard and swipe navigation; lazy loading.
- Every image needs an alt text, a caption and a collection tag. No unlabeled decorative stock in the gallery.

### 5.8 Contact

- Form: name, email, organization, enquiry type (Partnership · Speaking · Research · Media · Other), message, consent checkbox. Spam protection (honeypot plus invisible CAPTCHA or equivalent).
- Direct details: institutional email `selamu.yisihak@ftveti.edu.et` (card-confirmed), Gmail as secondary `[CONFIRM public use]`, a single confirmed phone/WhatsApp number `[CONFIRM which]`, WeChat ID `rafu2005` `[CONFIRM public use]`, city "Addis Ababa, Ethiopia". **No street address.**
- "Request speaker kit" button (downloads a one-page PDF with short bio, topics, headshot).

### 5.9 Footer (all pages)

Tagline "Innovation · Education · Africa's Prosperity", location, social icons (only those with URLs), quick links, privacy link, © year.

---

## 6. Client asset intake (the six collections)

The client has prepared six collections. The contents were **not** available when this document was written, so the agent must follow this intake procedure and report gaps.

### 6.1 Expected structure

```
/assets-source/
  01-professional-profile/
  02-teaching-and-engineering/
  03-conferences-and-events/
  04-certificates/
  05-awards-and-achievements/
  06-international-collaboration/
  manifest.csv (or manifest.json)
```

Accept the client's original folder names ("01. Professional Profile", etc.) and **normalize to the slugs above**. Never overwrite or delete originals; write processed files to a separate output folder.

### 6.2 Manifest schema (one row per file; create it from the files if the client has none and ask the client to review)

| Field          | Required | Notes                                                     |
| -------------- | -------- | --------------------------------------------------------- |
| `id`           | yes      | unique slug                                               |
| `collection`   | yes      | one of the six slugs                                      |
| `file`         | yes      | relative path                                             |
| `type`         | yes      | photo, certificate, document, video, link                 |
| `title`        | yes      | public title                                              |
| `caption`      | yes      | one honest sentence                                       |
| `alt`          | yes      | descriptive alt text                                      |
| `date`         | if known | ISO format                                                |
| `place`        | if known | city, country, or "online"                                |
| `people_shown` | optional | only with consent                                         |
| `credit`       | yes      | photographer/owner                                        |
| `rights_ok`    | yes      | true/false; false = do not publish                        |
| `verified`     | yes      | true only if a document or independent source supports it |
| `source_url`   | optional | independent confirmation                                  |
| `featured`     | optional | home/hero candidate                                       |
| `order`        | optional | display order                                             |
| `publish`      | yes      | true/false                                                |

### 6.3 Processing rules

- **Photos:** generate responsive sets (480/768/1200/1920 px) in AVIF and WebP with JPEG fallback; keep aspect ratios; strip GPS and other EXIF data; set explicit width/height to avoid layout shift.
- **Hero portrait:** background-removed cut-out (alpha WebP/PNG) plus a standard rectangular version for social cards.
- **Certificates and documents:** rotate upright; produce a web-resolution preview; crop out sensitive data (ID numbers, signatures, stamps beyond what the client approves); optionally add a subtle "Copy for display" watermark; keep the full-resolution file off the public site unless the client approves a download.
- **Never publish** passports, national IDs, bank or health documents, or private photos, even if they are in the folders. Skip and list them in the intake report.
- **Videos:** link or embed from YouTube/Vimeo; no auto-play with sound.
- **Missing or low-quality assets:** use a neutral branded placeholder labeled in the build log, never a stock or AI photo presented as real.

### 6.4 Intake report (agent output before building)

List: files found per collection, items skipped (and why), items missing a caption/date/credit, images below 1200 px, probable duplicates, and anything that conflicts with the profile file. Ask the client to approve before launch.

---

## 7. Design system

### 7.1 Color tokens (estimated by eye from the mockup; the designer may refine)

| Token        | Value     | Use                                           |
| ------------ | --------- | --------------------------------------------- |
| `--navy-900` | `#0B2447` | headings, primary text, nav button            |
| `--navy-700` | `#15406B` | secondary text, subhead                       |
| `--blue-500` | `#2F80C8` | links, secondary buttons                      |
| `--sky-100`  | `#E7F3FB` | section backgrounds                           |
| `--sky-50`   | `#F5FAFE` | page background gradient start                |
| `--gold-500` | `#E3A21A` | primary CTA, highlights, active nav underline |
| `--gold-100` | `#FFF4D9` | achievement card fill                         |
| `--ink-600`  | `#475569` | body text                                     |
| `--white`    | `#FFFFFF` | cards (with 60–80% opacity for glass)         |

Provide a dark theme that keeps navy backgrounds and gold accents; check contrast (WCAG AA).

### 7.2 Typography

- **Headings:** bold geometric sans (Montserrat, Poppins or Plus Jakarta Sans), uppercase for the hero name only.
- **Body:** Inter or similar, 16–18 px base, 1.6 line height.
- Load only needed weights; self-host or use a performant font CDN; `font-display: swap`.
- Add **Noto Sans SC** and **Noto Sans Ethiopic** subsets only when those languages are enabled.
- _This replaces the serif headline suggestion in the profile file; the mockup uses sans-serif._

### 7.3 Components

- Pill navigation, buttons (gold primary, navy solid, outline), chips, glass info cards, icon tiles with glow, timeline, card grids, certificate cards, lightbox, map with animated arcs, stat strip, quote card, form fields, toast messages.
- Corner radius 16–24 px; soft shadows (`0 10px 30px rgba(11,36,71,.08)`); 8-pt spacing scale; max content width ~1200 px.

### 7.4 Imagery and iconography

- Real photography only for people, events, certificates and places. Decorative elements (circuit lines, robot-arm line art, map arcs, skyline silhouette) are **original SVG** and clearly decorative (`aria-hidden`).
- Icons: a consistent outline set (e.g., Lucide).
- The robot-arm artwork must not imitate a specific commercial robot brand.

### 7.5 Motion

- Subtle: fade/slide on scroll, hover lift on cards, animated map arcs, count-up on stat numbers only when numbers are confirmed.
- Respect `prefers-reduced-motion`.

### 7.6 Responsive behavior

- Breakpoints: 360, 768, 1024, 1280, 1536.
- Mobile: hero stacks (text first, portrait below with the robot art reduced), stat strip becomes a 2×2 grid, nav becomes a full-screen menu, gallery two columns, timeline single column.

---

## 8. Functional requirements

| ID  | Requirement                                                                                                                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | Sticky nav with scroll-spy on Home; separate-page active states elsewhere                                                                                                                         |
| F2  | "Download CV" serves a **corrected, current PDF** (not the original six-page CV with errors). The agent drafts it from verified profile data; client approves before publishing                   |
| F3  | Contact form with validation, spam protection, success and error states, and email delivery to a confirmed address; store no data on the site beyond what the delivery service needs              |
| F4  | Gallery with collection filters, lightbox, captions, keyboard navigation                                                                                                                          |
| F5  | Certificate viewer with metadata and "verified" badge only where `verified = true`                                                                                                                |
| F6  | Publication list with filter by year and search; export of citations is optional                                                                                                                  |
| F7  | Collaboration map: hover/tap nodes show a short card                                                                                                                                              |
| F8  | Language switcher scaffold (EN default; ZH and AM ready), `hreflang`, UTF-8                                                                                                                       |
| F9  | Light/dark mode toggle, respecting system preference                                                                                                                                              |
| F10 | Click-to-chat WhatsApp and optional WeChat QR (only with client consent)                                                                                                                          |
| F11 | Cookie-light, privacy-friendly analytics (e.g., Plausible/Umami) and a privacy page; no tracking before consent if cookies are used                                                               |
| F12 | Custom 404, sitemap.xml, robots.txt, RSS (if blog is added)                                                                                                                                       |
| F13 | Content editable without code: structured content files (Markdown/JSON/YAML) or a lightweight Git-based CMS; images added by dropping files into the collection folders and updating the manifest |

---

## 9. Content rules (non-negotiable)

1. Publish only ✅ verified items, or 🟡 items the client has explicitly approved in writing. Never publish 🔴 items.
2. Every number, title and date must trace to the profile file or a client document. No invented statistics, student counts, citations, h-index or testimonials.
3. Direct quotes must be exact, short, and attributed with source and date. Otherwise paraphrase without quotation marks.
4. Photos must be real, credited and cleared. AI-generated or stock imagery must not be presented as the client's real life or events.
5. No government, UN, CIDCA, UNIDO, university or EPIP logos or emblems without written permission.
6. Mark pending items in code comments and a build log as `[CONFIRM: …]`; do not leave visible placeholder text on the live site.
7. Respect privacy: no street address, no personal documents, no minors' images without clear consent.
8. Write in clear, active English. Do not copy the CV's phrasing; use the copy bank in the profile file.

---

## 10. Non-functional requirements

**Performance** (target audience includes mobile users on variable networks in Ethiopia):

- Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices, SEO.
- LCP < 2.5 s, CLS < 0.1, INP < 200 ms on a mid-range phone over 4G.
- Initial JS under 150 KB gzipped; hero image under 150 KB; total page weight under ~1.5 MB on first load; lazy-load below-the-fold media; preload hero image and critical font.

**Accessibility:** WCAG 2.2 AA; semantic landmarks; focus styles; skip link; alt text on all images; captions/transcripts for video; sufficient contrast, including text on glass cards; reduced-motion support; accessible lightbox and map alternatives (list view).

**SEO:**

- Title pattern: `Dr. Selamu Yisihak Handiso | Engineering Education, Smart Manufacturing & Robotics`.
- Meta descriptions per page; Open Graph and Twitter cards; canonical URLs; clean slugs.
- JSON-LD `Person` (use only verified fields; template in the profile file), `BreadcrumbList`, `ScholarlyArticle` for verified papers.
- Include all name variants in structured data (`alternateName`) and on the About page.

**Security and privacy:** HTTPS with HSTS; security headers (CSP, X-Content-Type-Options, Referrer-Policy); form spam protection; no secrets in the repo; dependency scanning; privacy notice; image metadata stripped.

**Browser support:** last two versions of Chrome, Edge, Safari, Firefox; Android 8+ and iOS 15+.

**Reliability:** archive or snapshot key press URLs; check outbound links on build; custom 404.

---

## 11. Recommended technical approach

- **Stack:** static-first framework (Astro or Next.js static export) with TypeScript, Tailwind CSS, and content collections for the six sections.
- **Content model:** `profile`, `teaching`, `events`, `certificates`, `awards`, `collaborations`, `publications`, `gallery` (all populated from the manifest and Markdown/JSON files).
- **Images:** build-time optimization pipeline (Sharp/Astro Image/next-image).
- **Hosting:** Cloudflare Pages, Netlify or Vercel with a custom domain `[CONFIRM domain]` and automatic HTTPS; CDN reachable from Ethiopia.
- **Forms:** managed form service or serverless function.
- **Repo hygiene:** README with setup, content-editing guide, asset-adding guide, and deployment steps.

---

## 12. Delivery phases

| Phase            | Output                                                                    | Gate                              |
| ---------------- | ------------------------------------------------------------------------- | --------------------------------- |
| 0. Intake        | Asset intake report (6.4) and list of open confirmations                  | Client reviews                    |
| 1. Foundations   | Design tokens, components, layout, nav, footer                            | Visual match to mockup            |
| 2. Content build | Home, About, Experience, Research, Achievements, Impact, Gallery, Contact | All claims pass Section 9         |
| 3. Hardening     | Performance, accessibility, SEO, security, forms                          | Acceptance checklist (Section 13) |
| 4. Launch        | DNS, analytics, redirects, handover docs                                  | Client sign-off                   |
| 5. Post-launch   | Add ORCID/Google Scholar links, testimonials, news feed                   | As available                      |

---

## 13. Acceptance checklist

**Design and layout**

- [ ] Home page matches the mockup's structure, spacing, colors and glass-card style on desktop; mobile layout is polished.
- [ ] Hero uses a real, high-resolution client portrait.
- [ ] No mockup photograph appears anywhere.

**Content accuracy**

- [ ] Every correction in Section 3 is applied.
- [ ] No 🔴 item appears; no `[CONFIRM]` text is visible.
- [ ] WRCC is described as a 2021 World Robot Contest Championships team first place.
- [ ] "17+ years" (or the client's confirmed figure) is used consistently.
- [ ] CEO titles match the confirmed wording.
- [ ] Each quote is exact and sourced, or paraphrased without quotation marks.

**Assets**

- [ ] All six collections are mapped to their destinations (Section 4.2).
- [ ] Each published image has alt text, caption, credit and `rights_ok = true`.
- [ ] No sensitive documents are public.

**Functionality**

- [ ] Contact form delivers and handles errors; spam protection works.
- [ ] CV download works and is the corrected version.
- [ ] Gallery filters, lightbox and certificate viewer work with keyboard and touch.
- [ ] Social icons appear only for confirmed accounts.

**Quality**

- [ ] Lighthouse mobile ≥ 90 in all four categories.
- [ ] WCAG 2.2 AA checks pass (automated plus manual keyboard and screen-reader spot checks).
- [ ] Structured data validates; sitemap and robots are live.
- [ ] All external links tested.

---

## 14. Open decisions for the client

1. **Display name and title:** "Dr. Handiso Selamu Yisihak" (as in the mockup) or "Dr. Selamu Yisihak Handiso" (as in the CV and GFP)?
2. **Confirmed titles and dates** for the two CEO roles and for "Associate Professor" (and the correct institution name).
3. **Years of experience:** confirm the 2009 start so the site can say "17+".
4. **Ph.D. exact title** (diploma) and whether "Eng." is a registered designation.
5. **Phone/WhatsApp number to publish** (the CV and card disagree) and whether to publish the Gmail address and WeChat ID.
6. **Social accounts** (YouTube, ResearchGate, ORCID, X, Google Scholar) and the **domain name**.
7. **Language versions:** English only at launch, or also Chinese and Amharic?
8. **Logo permissions** for CIDCA, UNIDO, TUTE, EPIP, and the unnamed blue logo on his cards.
9. **Photo rights** and higher-resolution originals of portraits and event photos.
10. **Publication evidence** for the Zenodo item and the "SCI/SSCI/EI" claim (otherwise omit both).

---

_End of document._
