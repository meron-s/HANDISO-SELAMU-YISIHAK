# UIUX_PROMPT.md

**Project:** Personal website for Dr. Selamu Yisihak Handiso
**Goal:** The live website must look **exactly like the supplied mockup image** (layout, spacing, colors, typography, effects, component styling), while all text facts and photographs follow the verified content rules.
**Companion files:** `CLIENT_PERSONAL_PROFILE.md` · `WEBSITE_REQUIREMENTS.md` · `CONTENT_AND_ASSET_GUIDE.md`
**Reference image:** the mockup (853 × ~1280 px long page). It is the single source of truth for **visual design only**.

---

## PART A. MASTER PROMPT (paste this into the building agent)

```
You are a senior front-end engineer and UI designer. Rebuild the attached mockup image as a
production website with PIXEL-LEVEL VISUAL FIDELITY.

INPUTS
- Mockup image (visual reference, 853 px wide; scale ×1.688 to get the 1440 px desktop design).
- UIUX_PROMPT.md (this file): measurements, tokens, components, states.
- CLIENT_PERSONAL_PROFILE.md, WEBSITE_REQUIREMENTS.md, CONTENT_AND_ASSET_GUIDE.md (facts, rules, assets).

RULES
1. Match the mockup's layout, proportions, spacing, colors, gradients, shadows, glass cards, icon style,
   typography and decorative details as closely as possible at 1440 px, then adapt responsively
   (tablet 1024/768, mobile 390) keeping the same look and feel.
2. Build every section in the same order: Header, Hero, gold divider, About, Areas of Expertise,
   Achievements & Highlights, Research & Contributions + China-Africa Impact, Gallery + CTA, Footer.
3. Use the text in "PRODUCTION TEXT" (Part F). The mockup's literal text is used ONLY in a hidden
   "fidelity preview" mode for visual comparison; it must never be deployed (several mockup claims are
   inaccurate or unverified).
4. Do NOT reuse any photograph from the mockup. The people, podium, robot-competition, summit,
   graduation and campus pictures are illustrative. Use the client's real photos from the six asset
   collections, with the SAME crops, masks, frames and effects as the mockup. If a real photo is missing,
   render a neutral branded placeholder (never a fake photo) and list it in the intake report.
5. Decorative art (circuit lines, world map, Africa map with arcs, skyline silhouette, robot-arm line art,
   gear monogram) must be original SVG made for this site. No third-party or government logos.
6. Implement as a static-first site (Astro or Next.js + Tailwind + TypeScript) with content in data files.
7. Performance: Lighthouse mobile >= 90, LCP < 2.5 s. Accessibility: WCAG 2.2 AA.
8. After building, run the visual QA in Part H and report the diff results and any deviations.

DELIVERABLES
- Working site, design tokens file, component library, SVG asset set, visual-diff report,
  intake report of missing real photos, and a README.
```

---

## PART B. Canvas, grid and scale

| Item                       | Reference (mockup, 853 px) | Desktop build (1440 px)                                |
| -------------------------- | -------------------------- | ------------------------------------------------------ |
| Scale factor               | 1                          | **×1.688**                                             |
| Page width                 | 853                        | 1440 (fluid; min 1280 for desktop layout)              |
| Content side padding       | ~37                        | **62 px**                                              |
| Content width              | ~816                       | **~1316 px** (x 62 → 1378)                             |
| Page height (all sections) | ~1280                      | **~2160 px**                                           |
| Column system              | none visible               | 12 columns, 24 px gutters inside the 1316 px container |
| Base spacing unit          | n/a                        | 8 px                                                   |

**Section heights (desktop 1440, ± 10 px):**

| Section                        | y start | y end | Height  |
| ------------------------------ | ------- | ----- | ------- |
| Header (floating, over hero)   | 24      | 73    | overlay |
| Hero                           | 0       | 726   | 726     |
| Gold hairline divider          | 726     | 728   | 2       |
| About                          | 728     | 1142  | 414     |
| Areas of Expertise             | 1146    | 1366  | 220     |
| Achievements & Highlights      | 1368    | 1663  | 295     |
| Research + China-Africa Impact | 1663    | 1877  | 214     |
| Gallery strip + CTA            | 1888    | 2086  | 198     |
| Footer                         | 2093    | 2160  | 67      |

Sections are separated by faint blue tint changes and thin hairlines, not hard borders. Backgrounds blend from white to pale sky blue.

---

## PART C. Design tokens

### C.1 Colors (sampled by eye from the mockup; tune with an eyedropper against the image)

```css
:root {
  --navy-900: #10264a; /* headings, H1 line 1, nav text */
  --navy-800: #17335f;
  --royal-700: #1d3e8f; /* "Let's Connect" button */
  --teal-700: #0f5f80; /* hero subhead */
  --blue-600: #1f8fcb; /* "Explore / Learn More" buttons, links, icons */
  --blue-400: #5bb6e6; /* line-art strokes, glows */
  --sky-100: #e6f3fb; /* section tint */
  --sky-50: #f4fafe; /* page bg start */
  --sky-200: #cde7f6; /* borders on glass, circuit lines */
  --gold-500: #e4a11b; /* primary CTA, "YISIHAK", "ME", active nav */
  --gold-400: #f5bc3e;
  --gold-600: #c98710;
  --gold-100: #fff3d6; /* achievements card fill */
  --ink-700: #243247; /* body text */
  --ink-500: #51607a; /* secondary text */
  --white: #ffffff;
  --glass-bg: rgba(255, 255, 255, 0.72);
  --glass-border: rgba(160, 205, 235, 0.65);
  --shadow-soft: 0 10px 30px rgba(16, 38, 74, 0.1);
  --shadow-card: 0 6px 20px rgba(31, 143, 203, 0.12);
}
```

**Gradients**

- Page/hero background: `linear-gradient(100deg,#F8FCFF 0%,#EAF5FC 45%,#D6EBF8 100%)` plus soft white radial haze behind the portrait (`radial-gradient(circle at 62% 45%, rgba(255,255,255,.9), transparent 55%)`).
- Gold button: `linear-gradient(180deg,#F7C148 0%,#E4A11B 55%,#D48F0E 100%)`, inner top highlight `inset 0 1px 0 rgba(255,255,255,.55)`, shadow `0 6px 14px rgba(228,161,27,.35)`.
- "YISIHAK" text: `linear-gradient(180deg,#F2B33A,#D8920F)` clipped to text.
- Achievements card fill: `linear-gradient(180deg,#FFFAEB,#FFEFC8)`.
- Gold divider: `linear-gradient(90deg,transparent,#E4A11B 15%,#F5BC3E 50%,#E4A11B 85%,transparent)`, 2 px.

### C.2 Typography

| Role                                    | Font                      | Weight  | Size @1440                       | Line height | Notes                                                                                |
| --------------------------------------- | ------------------------- | ------- | -------------------------------- | ----------- | ------------------------------------------------------------------------------------ |
| Hero H1                                 | Montserrat (alt: Poppins) | 800     | ~60–66 px                        | 1.05        | **Tune size so "HANDISO SELAMU" measures ≈ 574 px wide and "YISIHAK" ≈ 257 px wide** |
| Section H2 ("ABOUT ME")                 | Montserrat                | 800     | 30 px                            | 1.1         | Uppercase; second word gold                                                          |
| Subsection title ("Areas of Expertise") | Montserrat                | 700     | 24 px                            | 1.2         | Title case                                                                           |
| Hero subhead                            | Montserrat                | 700     | 24 px                            | 1.3         | Color `--teal-700`, max-width 520 px                                                 |
| Body                                    | Inter (alt: Poppins 400)  | 400/500 | 15–17 px                         | 1.55–1.6    | Color `--ink-700`                                                                    |
| Card title                              | Montserrat                | 700     | 22 px                            | 1.2         |                                                                                      |
| Small labels, nav                       | Inter                     | 500/600 | 14 px                            | 1           | Nav 14 px                                                                            |
| Chip                                    | Inter                     | 600     | 12 px, uppercase, tracking .08em | 1           |                                                                                      |
| Footer tagline                          | Montserrat                | 500     | 17 px, tracking .26em, uppercase | 1           |                                                                                      |

Load Montserrat 500/700/800 and Inter 400/500/600 only; `font-display:swap`.

### C.3 Radii, borders, shadows

- Pill buttons and nav: `999px`. Cards: `16–18px`. Gallery tiles: `12px`. Tilted photo frame: `24px`.
- Glass cards: `background: var(--glass-bg); backdrop-filter: blur(10px); border:1px solid var(--glass-border); box-shadow: var(--shadow-soft)`.
- Icon tiles: 1 px blue border with **chamfered/bracketed corners** (see D.5) and a faint outer glow `0 0 0 1px rgba(91,182,230,.25), 0 8px 18px rgba(31,143,203,.12)`.

### C.4 Iconography

Outline icons, 1.75 px stroke, rounded joins, blue `--blue-600` with occasional gold accent (use Lucide as base, adjust stroke and color). Icons used: calendar, medal, user/briefcase, graduation cap, briefcase, user, map-pin, star, robot arm, gear/cog, monitor with 3D box (CAx), AI chip, monitor with gear (TVET), trophy, book-open, globe, download, arrow-right, arrow-up-right, quote marks (gold, filled, curly).

---

## PART D. Section-by-section specification

> Coordinates are for the 1440 px desktop build (mockup × 1.688). `x`/`y` are page coordinates; `w`/`h` are sizes.

### D.1 Header (floating)

- **Logo (left):** x 59, y 28. Gear-shaped monogram "HSY" (gold gear outline, navy center disc with gold letters), 58 px tall, followed by a two-line wordmark "Handiso Selamu / Yisihak" in Montserrat 700, 17 px, navy. Create this monogram as an **original SVG**.
- **Nav pill (center):** x 343 → 1100 (w ≈ 758, centered), y 24, h 49, radius 999, `rgba(255,255,255,.8)` with blur, 1 px light-blue border, shadow `0 6px 18px rgba(16,38,74,.10)`. Items (14 px, 500): **Home · About · Experience · Research · Achievements · Impact · Gallery · Contact**, spaced ~34 px. Active item is gold (`--gold-500`) with a 2 px gold underline (~22 px wide) under the text.
- **CTA (right):** x 1222 → 1378, y 28, h 40, radius 10, background `--royal-700`, white text "Let's Connect" 14 px 600 and a small arrow-up-right icon in a rounded square on the right.
- **Behavior:** becomes sticky on scroll (top: 12 px), keeps pill shape, shadow increases; active item follows scroll position (scroll-spy) on Home and the current route on inner pages.

### D.2 Hero (y 0 → 726)

**Background layers (back to front):**

1. Gradient background (C.1).
2. **World-map dotted outline** in pale blue (`#CFE5F4`, ~35% opacity) behind the head area, x ≈ 790–1230, y ≈ 120–400. Original SVG.
3. **Addis Ababa-style skyline silhouette** (several tall towers, one with a spire at ~x 560, y 440–660; one slim tower at ~x 1250), pale blue-gray, ~30% opacity, blended into haze at the bottom. Original SVG.
4. Large gear outline (blue, thin) at x 1250–1330, y 85–170, ~40% opacity; thin circuit lines drifting from the right.
5. White haze gradient behind the portrait.

**Left content column** (x 62, max-width ~520):

- **Chip:** y 165, h 35, padding 0 18 px, radius 6, bg `#E3F1FB`, 1 px border `#9CCBEA`, text `PH.D. • ROBOTICS ENGINEER • EDUCATOR • RESEARCHER` (12 px, 600, tracking .08em, color `#17509A`).
- **H1 line 1** "HANDISO SELAMU" navy, top y ≈ 214; **line 2** "YISIHAK" gold gradient, directly below (line-height 1.05).
- **Subhead:** top y ≈ 366, teal, two lines: "Advancing Robotics, Intelligent Manufacturing / & TVET for a Skilled Africa".
- **Paragraph:** top y ≈ 442, 17 px, ink-700, 4 lines max, width ~500.
- **Buttons:** y 543, h 46.
  - Primary "About Me" with a user icon on the left and arrow on the right: w 186, gold gradient button (C.1), text navy 15 px 600.
  - Secondary "Download CV" with download icon left and arrow-down right: w 210, white fill, 1.5 px `#C9D8E8` border, navy text; left of it a 20 px gap.
- **Stat strip:** x 62 → 748 (w 686), y 641 → 702 (h 61), radius 14, glass card; four equal cells separated by 1 px `#D5E3EF` dividers; each cell: 26 px icon (blue or gold), two-line text (12 px: bold first line navy, second line slate). Hover: icon lifts 2 px.

**Right content:**

- **Portrait cut-out** (real photo, background removed, formal suit): width ≈ 565, positioned x ≈ 650 → 1215, aligned to the hero bottom edge (fades into the divider). Head top at y ≈ 95. Add a faint white rim-light and soft ground shadow. Use WebP with alpha; fallback PNG.
- **Quote card:** x 1128 → 1376 (w 248), y 165 → 297 (h ~132), radius 18, glass white; gold curly open-quote at top-left (22 px) and close-quote at bottom-right; text "Bridging Knowledge and Innovation for a Better Tomorrow" (Montserrat 600 italic-feel/regular, 20 px, navy, 3 lines, left-aligned).
- **Robot arm** (right edge): x 1085 → 1440, y 320 → 726, a white industrial robot arm (two segments reaching up/left toward the portrait). Use the **client's real robot/lab photo** cut-out if available; otherwise an original SVG/3D-style illustration. It overlaps the portrait slightly behind the shoulder.

### D.3 Gold divider

Full-width 2 px gold hairline at y ≈ 726 (gradient, C.1), with a very soft 8 px shadow below.

### D.4 About (y 728 → 1142)

Background: `--sky-50` to `--sky-100` gradient with faint **circuit-trace patterns** on the far left and top (blue lines with small nodes, ~25% opacity).

- **Photo (left):** frame x 59 → 442 (w ≈ 383), y 751 → 1106 (h ≈ 355), radius 24, 6 px white border, rotated **-3°**, soft shadow. A thin neon-blue outline (2 px, `--blue-400`, glow) is offset 14 px up-left behind it, with small circuit nodes at its corners. Content: real event/podium photo.
- **Text column** (x 478, width ~493):
  - H2 "ABOUT **ME**" (ME in gold) at y ≈ 780.
  - Paragraph 1 (y ≈ 825) and paragraph 2 (y ≈ 955), 15.5 px / 1.6, ink-700.
  - Button "Learn More →": outline pill, h 40, w 176, 1.5 px `#9FB4CC` border, navy text, y ≈ 1075.
- **Info card (right):** x 1018 → 1379 (w 361), y 773 → 1111 (h 338), radius 16, glass white, padding 20. Five rows (each ~62 px) with hairline separators:
  1. graduation-cap icon (navy) + **Degree** (bold) / institution (regular)
  2. briefcase icon + **Role** / organization
  3. user icon + **Academic title** / institution
  4. map-pin icon + **Addis Ababa, Ethiopia** / "Global Partnerships"
  5. gold star icon + **Years** / "of Professional Experience"
     Text sizes: title 15 px 700 navy, subtitle 13.5 px slate.

### D.5 Areas of Expertise (y 1146 → 1366)

- **Heading** "Areas of Expertise" at x 62, y 1165 with a small blue circuit-line ornament to its right (~40 px).
- **Five tiles**, x 62 → 1084, y 1203 → 1337: each w 192, h 132, gap 14. Glass white background, 1 px blue border, **corner brackets**: use two small L-shaped accents at top-left and bottom-right (blue, 2 px, 14 px long) and chamfer the other two corners ~10 px (`clip-path`). Soft blue glow. Icon (44 px, blue outline with a gold accent dot) centered at the top third; label 15 px 700 navy, centered, up to two lines.
  1. **Robotics & Mechatronics** (robot-arm icon)
  2. **Intelligent Manufacturing** (gear/cog icon)
  3. **Computer-Aided Technologies (CAx)** (monitor + 3D cube icon)
  4. **AI & Automation** (chip icon with "AI")
  5. **TVET & Skills Development** (monitor with gear/stats icon)
- **Right ornament:** line-art robot arm (blue, 1.5 px) with a glowing gold ring at the joint and circuit traces, x 1100 → 1380, y 1160 → 1345, ~60% opacity. Original SVG.
- **Hover:** tile lifts 4 px, glow intensifies, icon stroke turns gold briefly.

### D.6 Achievements & Highlights (y 1368 → 1663)

- **Heading:** "**ACHIEVEMENTS** & Highlights" ("ACHIEVEMENTS" bold uppercase, "& Highlights" regular), 26 px at x 62, y 1392.
- **Gold card (left):** x 62 → 537 (w 475), y 1431 → 1640 (h 209), radius 14, fill `gradient gold-100`, **1.5 px gold gradient border**, shadow `0 8px 22px rgba(228,161,27,.18)`. Three rows (≈ 68 px each) with hairline `#F0D9A0` dividers; left icon 34 px: medal (row 1), trophy (rows 2 and 3), all gold with subtle shine. Row title: uppercase/bold 16 px, gold-brown (`#B77900`) for row 1 ("GOLD MEDAL"-style), navy-brown (`#7A4E00`) elsewhere; subtitle 13.5 px slate.
- **Vertical divider** between card and quote panel: 1 px `#D5E3EF` at x ≈ 575.
- **Quote panel (right):** x 603 → 1379 (w 776), y 1396 → 1640 (h 244), radius 16, white glass. Left 45%: large gold open-quote glyph (30 px), quote text Montserrat 700, ~25 px, navy, 4 lines, then attribution "— …" 14 px. Right 55%: **real photo** of a robotics/training scene, edge faded into the white panel with `mask-image: linear-gradient(90deg, transparent 0, #000 25%)`.

### D.7 Research & Contributions + China-Africa Impact (y 1663 → 1877)

- **Background:** a large pale **Africa map silhouette** (and eastern Asia hint at right) spanning x ≈ 520–960, y ≈ 1660–1880, in light blue/gray, with **glowing connection arcs** (orange-gold and blue) from Addis Ababa to Tianjin/Beijing and to other nodes; small glowing dots at nodes. Original SVG with animated dash offset.
- **Left card:** x 62 → 532 (w 470), y 1680 → 1871 (h 191), radius 18, glass white. Book-open icon (blue, 40 px) at left; title "Research & Contributions" (22 px 700 navy); 3–4 line paragraph (14.5 px); button "Explore My Research →" solid `--blue-600`, white text, h 37, radius 999, ~208 px wide, bottom-left of the card.
- **Right card:** x 937 → 1379 (w 442), same y/h. Globe icon (blue); title "China-Africa Impact"; paragraph; button "Learn More →" same style.

### D.8 Gallery strip + CTA (y 1888 → 2086)

- **Four tiles:** x 30 → 1105; each w 255, h 165, radius 12, 3 px white border, shadow `0 8px 18px rgba(16,38,74,.18)`, gap 12; hover: scale 1.03, caption brightens. Bottom caption bar: dark navy gradient overlay (`linear-gradient(0deg,rgba(10,25,50,.88),transparent)`), white 12.5 px 600 text, max 2 lines, 10 px padding.
  - Tile images come from the collections (see Part F, gallery).
- **CTA block (right):** x 1122 → 1380. A slanted gold accent line on its left edge (a 3 px gold gradient line skewed ~10°, height ~120 px). Title "Let's Work Together" (Montserrat 800, 25 px, navy), line of text (14 px, slate, 2 lines), button "Contact Me →": gold pill, h 40, w 166 at the bottom.

### D.9 Footer (y 2093 → 2160)

- Top hairline: 1 px `--sky-200` with a thin gold gradient strip above (as in D.3 but 1 px).
- **Left:** social icons, 36 px circles with 1.5 px navy outline, 14 px gap; icons: LinkedIn, YouTube, ResearchGate, ORCID, X (render **only** those with real URLs; keep spacing consistent).
- **Center:** `INNOVATION  •  EDUCATION  •  AFRICA'S PROSPERITY` (17 px, tracking .26em, navy, gold bullets).
- **Right:** blue map-pin icon + "Addis Ababa, Ethiopia" (14 px, navy).

---

## PART E. Interaction, motion, states

| Element        | Default                     | Hover                                 | Focus                         | Active           |
| -------------- | --------------------------- | ------------------------------------- | ----------------------------- | ---------------- |
| Nav item       | navy text                   | gold text, underline grows 0 → 22 px  | 2 px gold outline offset 3 px | gold + underline |
| Gold button    | gradient (C.1)              | brighten +6%, lift 2 px, shadow grows | 3 px navy-blue ring           | press down 1 px  |
| Outline button | white fill                  | `#F2F8FD` fill, border blue           | ring                          |                  |
| Blue buttons   | `--blue-600`                | `#1779AE`                             | ring                          |                  |
| Icon tile      | see D.5                     | lift 4 px, glow                       | ring                          |                  |
| Gallery tile   |                             | scale 1.03, overlay lighter           | ring                          | open lightbox    |
| Info card rows |                             | row bg `#F2F8FD`                      |                               |                  |
| Links in text  | blue, underline offset 3 px | gold underline                        | ring                          |                  |

**Page-load and scroll animation (subtle):** fade-up 12 px over 500 ms with 80 ms stagger for hero text; portrait fades in; stat cells count-up **only for confirmed numbers**; map arcs animate once in view (stroke-dashoffset 1.6 s); decorative circuit nodes pulse slowly. All motion disabled under `prefers-reduced-motion`.

**Lightbox:** dark navy overlay 85%, centered image, caption, prev/next, ESC, swipe.

---

## PART F. Production text and asset mapping

The layout must be built to hold the **mockup-literal text** (for visual QA) and the **production text** below. Store both in `content/ui.json` with a `FIDELITY_PREVIEW` flag. In preview mode, show a diagonal "PREVIEW — NOT FOR PUBLICATION" watermark and block deployment (CI check).

### F.1 Text mapping

| Slot              | Mockup-literal (preview only)                                                                                                                                                                         | **Production text**                                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wordmark          | Handiso Selamu Yisihak                                                                                                                                                                                | Handiso Selamu Yisihak `[order per client decision]`                                                                                                                  |
| Chip              | PH.D. • ROBOTICS ENGINEER • EDUCATOR • RESEARCHER                                                                                                                                                     | same                                                                                                                                                                  |
| H1                | HANDISO SELAMU / YISIHAK                                                                                                                                                                              | same `[order per client decision]`; add "Dr." in page title and About                                                                                                 |
| Subhead           | Advancing Robotics, Intelligent Manufacturing & TVET for a Skilled Africa                                                                                                                             | same                                                                                                                                                                  |
| Hero paragraph    | Ph.D. in Engineering Education, Mechanical Engineer & passionate educator with over 18 years of leadership in robotics and industrial innovation.                                                     | Ph.D. researcher in intelligent manufacturing and robotics, and a passionate educator with 17+ years in technical and vocational education and training.              |
| Stat 1            | 18+ Years Experience                                                                                                                                                                                  | 17+ Years / in Education & Training `[confirm]`                                                                                                                       |
| Stat 2            | World Robot Contest Gold Medalist                                                                                                                                                                     | WRCC 2021 / First Place (Team)                                                                                                                                        |
| Stat 3            | CEO, China-Africa-UNIDO CoE                                                                                                                                                                           | CEO / Center of Excellence for Engineering                                                                                                                            |
| Stat 4            | Associate Professor, FTVI                                                                                                                                                                             | Associate Professor / Federal TVET Institute — _hide this cell until confirmed_                                                                                       |
| Quote card        | Bridging Knowledge and Innovation for a Better Tomorrow                                                                                                                                               | same (brand tagline, not attributed)                                                                                                                                  |
| About paragraph 1 | I am Handiso Selamu Yisihak, an Ethiopian mechanical and manufacturing engineer, TVET educator and robotics researcher. I hold a Ph.D. … AI-driven intelligent manufacturing and industrial robotics. | Use bio from the profile file §17.2/17.3, shortened to ~60 words and 2 paragraphs (no "mechanical engineer" unless confirmed)                                         |
| About paragraph 2 | My mission is to advance skills, promote innovation, and contribute to Africa's industrial growth through education, research and technology.                                                         | same                                                                                                                                                                  |
| Info row 1        | Ph.D. in Engineering Education / TUTE, China                                                                                                                                                          | Ph.D. / Tianjin University of Technology and Education `[field per diploma]`                                                                                          |
| Info row 2        | CEO / China-Africa-UNIDO Center of Excellence for Engineering                                                                                                                                         | CEO / Center of Excellence for Engineering (CEE)                                                                                                                      |
| Info row 3        | Associate Professor / Federal TVT Institute                                                                                                                                                           | Associate Professor / Federal TVET Institute — _hide row until confirmed_                                                                                             |
| Info row 4        | Addis Ababa, Ethiopia / Global Partnerships                                                                                                                                                           | same                                                                                                                                                                  |
| Info row 5        | 18+ Years / of Professional Experience                                                                                                                                                                | 17+ Years / of Professional Experience `[confirm]`                                                                                                                    |
| Expertise tiles   | Robotics & Mechatronics · Intelligent Manufacturing · Computer-Aided Technologies (CAX) · AI & Automation · TVET & Skills Development                                                                 | same, with "(CAx)"                                                                                                                                                    |
| Achievement 1     | GOLD MEDAL / World Robot Contest Championships (2021)                                                                                                                                                 | FIRST PLACE (TEAM) / World Robot Contest Championships (2021)                                                                                                         |
| Achievement 2     | Leadership in Luban Workshops / Promoting Skills & Industrialization in Africa                                                                                                                        | Key Teacher, Ethiopia Luban Workshop / EPIP Level 1 training, Tianjin (2021)                                                                                          |
| Achievement 3     | Key Publication / Leader's Role and its Effect on Organizational Change (Zenodo, 2022)                                                                                                                | Key Publication / _Artificial Intelligent Manufacturing Professionals for Modern Smart Industries from the TVET Sector_ (IJERT, 2020)                                 |
| Quote             | "Practical, high-end technology training sets the difference — you will practice immediately what you have learned." — Handiso Selamu Yisihak                                                         | "You will practice immediately what you have learned." — Handiso Selamu Yisihak, Africanews, March 2023 (exact fragment, with source link)                            |
| Research card     | Dedicated to advancing research in intelligent manufacturing, robotics, and engineering education…                                                                                                    | Research on AI-enabled manufacturing professionals, intelligent manufacturing in small enterprises, and leadership in TVET institutions.                              |
| Impact card       | Leading the China-Africa-UNIDO Center of Excellence for Engineering and the Luban Workshops…                                                                                                          | Supporting skills cooperation between China and Africa through the Ethiopia Luban Workshop and EPIP training, and leading engineering excellence work in Addis Ababa. |
| Gallery captions  | Advanced Robotics & Automation Lab · High-level International Summit & Delegation Meeting · Doctoral Graduation Ceremony · Federal TVT Institute / Center of Excellence Modern Campus                 | Captions from the manifest of **real** photos (what, where, when). Drop any tile that has no real photo                                                               |
| CTA               | Let's Work Together — For education, innovation, and sustainable development.                                                                                                                         | same                                                                                                                                                                  |
| Footer            | INNOVATION • EDUCATION • AFRICA'S PROSPERITY / Addis Ababa, Ethiopia                                                                                                                                  | same                                                                                                                                                                  |
| Buttons           | About Me · Download CV · Learn More · Explore My Research · Contact Me · Let's Connect                                                                                                                | same                                                                                                                                                                  |

**Rules for unconfirmed items:** if a slot's source is 🟡/🔴 in the profile file and there is no client approval, **remove that stat cell, row or card item and let the flex/grid layout re-center**. Do not leave placeholders visible.

### F.2 Photo slots (use real client photos only)

| Mockup slot            | Needed real asset                                                          | Treatment                                  |
| ---------------------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| Hero portrait          | Formal portrait (suit), high-res, background removed                       | Cut-out PNG/WebP, rim-light, ground shadow |
| About podium photo     | Photo of him speaking at an event (collection 03)                          | 383 × 355 crop, -3° tilt, neon outline     |
| Robot arm (hero right) | Real robot photo from his lab/training (collection 02) or original SVG     | Cut-out, slight overlap with portrait      |
| Achievements photo     | Robot-competition/training scene (collection 05 or 02)                     | Fade mask to the left                      |
| Gallery tile 1         | Robotics/automation lab (collection 02)                                    | 255 × 165 crop                             |
| Gallery tile 2         | Meeting/delegation/summit (collection 06 or 03)                            | with consent                               |
| Gallery tile 3         | Graduation/ceremony (collection 01/04) — only if the client has a real one |                                            |
| Gallery tile 4         | Federal TVET Institute / Center of Excellence campus (collection 06)       |                                            |

---

## PART G. Responsive adaptation (the mockup shows desktop only)

Preserve the same visual language at every breakpoint.

**Tablet (1024 → 768):**

- Header: nav pill collapses to icon + "Menu" pill; CTA stays.
- Hero: two columns with the portrait at 45% width; stat strip becomes a 2 × 2 grid under the buttons; robot arm scaled to 70%.
- About: photo above text; info card full width under text.
- Expertise: tiles wrap to 3 + 2 (centered).
- Achievements: gold card above quote panel.
- Research/Impact cards stack; map remains behind.
- Gallery: 2 × 2 grid; CTA below.

**Mobile (390):**

- Header: logo + hamburger (full-screen menu with the same pill style items), "Let's Connect" in the menu.
- Hero: text first (chip, H1 at ~34 px, subhead 18 px, paragraph 15 px), buttons stacked full width, portrait below with the quote card overlapping its top-right; robot arm hidden or reduced; stat strip 2 × 2.
- Sections follow single-column order; icon tiles 2-up with the fifth centered; gallery as horizontal scroll-snap carousel; footer stacks (icons, tagline, location).
- Minimum touch target 44 × 44 px.

**Wide screens (≥ 1600):** keep content max-width at 1440 centered; extend background gradient and decorative layers.

---

## PART H. Visual QA (must be run and reported)

1. Render the build at **1440 × 2160** with Playwright (Chromium) after fonts and images load.
2. Scale the mockup image to 1440 px wide and overlay it at 50% opacity in a diff view.
3. Compare each section's bounding boxes with Part B/D coordinates; tolerance **±12 px** for positions and **±4%** for font sizes.
4. Run a perceptual diff (SSIM) per section **excluding photo regions and text content**. Targets: header ≥ 0.92, hero background/layout ≥ 0.88, other sections ≥ 0.90.
5. Check color deltas (ΔE < 6) for primary tokens: navy, gold, blue buttons, backgrounds.
6. Validate text widths: "HANDISO SELAMU" ≈ 574 px, "YISIHAK" ≈ 257 px (±6%).
7. Capture screenshots at 1440, 1024, 768, 390 and attach to the report.
8. Confirm preview-mode text never ships: CI fails if `FIDELITY_PREVIEW` is true in the production build or if any mockup-only string (e.g., "Gold Medalist", "18+", "Doctoral Graduation Ceremony", "Zenodo, 2022") exists in built HTML.

---

## PART I. Decorative asset production (non-person art only)

Create these as **original SVG/PNG**; do not use third-party logos or copyrighted artwork.

| Asset                  | Description                                                                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| HSY monogram           | Gold gear ring with navy center disc and gold "HSY"; works at 24–64 px; mono version                                                                 |
| Circuit pattern        | Thin blue traces with small circular nodes, tileable, 20–30% opacity                                                                                 |
| World map (dotted)     | Light-blue dotted continents, cropped to the top-center hero area                                                                                    |
| Skyline                | Silhouette of tall towers (generic modern city; not a copy of any specific copyrighted illustration)                                                 |
| Africa–Asia map + arcs | Africa and East Asia silhouettes; Addis Ababa (gold node) to Tianjin/Beijing (blue node) arcs, plus 2–3 optional secondary nodes the client approves |
| Robot-arm line art     | 6-axis arm, 1.5 px blue stroke, gold joint ring, circuit traces                                                                                      |
| Icons                  | The list in C.4, consistent stroke                                                                                                                   |
| Quote glyphs           | Gold curly quotes, filled                                                                                                                            |

If using an image generator for decorative backgrounds only, use prompts such as: _"Pale blue abstract technology background, thin circuit traces, soft light haze, no people, no text, 3200×1400, high-key, white to sky blue gradient."_ Never generate faces, event scenes or documents.

---

## PART J. Acceptance checklist

- [ ] Home page at 1440 px matches the mockup's structure, spacing, colors, shadows and typography within the tolerances in Part H.
- [ ] Header pill, active gold underline, royal-blue "Let's Connect" button implemented as in D.1.
- [ ] Hero uses the same layering: skyline, dotted world map, cut-out portrait, robot arm, quote card, stat strip.
- [ ] About photo is tilted with neon outline; info card has five rows with icons.
- [ ] Five icon tiles with bracket/chamfer corners and glow.
- [ ] Achievements gold card with gold border; quote panel with faded photo.
- [ ] Africa map with animated arcs behind the two cards.
- [ ] Four gallery tiles with caption bars; CTA with slanted gold accent.
- [ ] Footer matches layout with tagline and location; only real social links appear.
- [ ] No mockup photograph used; all images are real, credited and cleared.
- [ ] All production text from Part F applied; unconfirmed items hidden; no visible `[CONFIRM]`.
- [ ] Responsive layouts for 1024, 768 and 390 are polished and keep the same look.
- [ ] Lighthouse mobile >= 90 in Performance, Accessibility, Best Practices, SEO; WCAG 2.2 AA checks pass.
- [ ] Visual QA report attached (Part H).

---

_End of document._
