## UI Non-Negotiables (Always Active)

- Follow `.agents/skills/design-taste/SKILL.md` (Gates 1–5) on EVERY UI build, edit, or follow-up. Read `DESIGN.md` (`## Direction` and `## Removed patterns`) first.
- NEVER add raw colors, default Tailwind colors, pale brand boxes, gradients, pills/badges/eyebrows, emojis, side stripes, card-in-card, or 3-column feature grids.
- Use `ink` ramp + neutral surface tokens (`src/styles/tokens.css`, `tailwind.config.mjs`) + 1px `border-subtle` / `border-strong` dividers; reserve `--brand` cleanly (`<= 10%` of viewport). If a rule cannot be met, STOP and ask.
- Keep verified client content, routes, SEO metadata, and real photography intact (`npm run check:forbidden` must pass).
- Run `node scripts/design-scan.mjs` on every changed UI file and end UI responses with the 2-line `PROOF`.
