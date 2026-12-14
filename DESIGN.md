# DESIGN.md — Project Design Contract

## Direction

```text
Product:   Executive portfolio, research archive, and TVET leadership record for Dr. Selamu Yisihak Handiso in Addis Ababa, Ethiopia.
Character: Authoritative, structured, grounded, technical.
World:     Deep midnight instrument panels, brushed amber brass hardware, Addis Ababa dusk skyline, and drafting blueprint paper.
Moments:   Full-screen robotics-and-world-map hero backdrop, verified WRCC 2021 / Luban Workshop / delegation photography, and career timelines.
Signature: Original 12-tooth HSY gold gear monogram (`HsyMonogram.astro`), crisp hairline rules (`border-subtle` / `rule-brass`), and tabular index numerals.
```

## Token System & Ramp (Section 6 Contract)

- **Ramp:** `ink` (`[data-ramp="ink"]` on `<html>` in `src/layouts/BaseLayout.astro`)
- **Light Brand Accent:** `--brand: #16397a` (`--brand-hover: #0f295c`, `--on-brand: #ffffff`) — contrast verified via `scripts/contrast-check.mjs` (`>= 9.9:1` on ink surfaces, `11.05:1` on-brand).
- **Dark Surface / Hero Accent (`[data-surface="dark"]` & `[data-theme="dark"]`):** `--bg: #090b10`, `--surface-1: #11141b`, `--brand: #e4a11b`, `--on-brand: #090b10`, `--brass: #e4a11b`.
- **Fonts:** Self-hosted `Montserrat` (`400`, `500`, `600`) for headings + `Inter` (`400`, `500`, `600`) for body text (`src/styles/fonts.css`).
- **Tailwind Color Lockout:** Configured via `theme.colors` in `tailwind.config.mjs` (semantic tokens `canvas`, `surface-*`, `ink-*`, `border-*`, `brand`, `brass`, `selected`, `danger`, `warning`, `scrim` only).

## Removed patterns

- Unverified claims, `[CONFIRM]` placeholders, and `FIDELITY_PREVIEW=true` overlays (enforced by `scripts/check-forbidden.mjs`).
- Illustrative/AI-generated mockup portraits and synthetic hero SVG watermarks over `#hero` photography.
- Saturated sky-blue background gradients, amber gradient boxes, text gradients (`bg-clip-text`), chamfered corner brackets, rotated portrait borders with neon dots, `backdrop-blur` glass cards, pill/eyebrow chips, uppercase tracked headings, `700`/`800` heavy weights, `3+` equal card grids, vertical `border-l-2` stripes, and native `<select>` / `<input type="checkbox">` controls.
