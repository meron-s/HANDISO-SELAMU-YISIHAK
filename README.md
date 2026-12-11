# Dr. Selamu Yisihak Handiso — Personal Website

Static personal website for **Dr. Selamu Yisihak Handiso** (engineering educator, robotics researcher, and TVET leader in Addis Ababa, Ethiopia).

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static output)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS
- **Images:** Sharp-based optimization pipeline (AVIF, WebP, JPEG)
- **Quality & Guardrails:** ESLint, Prettier, Husky, Commitlint, `scripts/check-forbidden.mjs`, GitHub Actions CI

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run lint
npm run typecheck
npm run build
npm run check:forbidden
```

## Content & Asset Workflow

All specifications live in `docs/`:

- `docs/CLIENT_PERSONAL_PROFILE.md` — verified facts, evidence tags, copy bank
- `docs/WEBSITE_REQUIREMENTS.md` — pages, sitemap, functional and non-functional targets
- `docs/CONTENT_AND_ASSET_GUIDE.md` — asset collections, manifest schema, claims ledger
- `docs/UIUX_PROMPT.md` — pixel-level design spec and visual QA
- `docs/DEPLOYMENT_AND_GIT_WORKFLOW.md` — branching, Conventional Commits, CI, deployment

### Adding Content

Structured content lives in `content/` (Markdown/JSON/YAML). Never publish unverified (`🔴`) claims or `[CONFIRM]` placeholders.

### Adding Assets

1. Place client originals in `assets-source/<collection>/` (gitignored, never committed).
2. Place any private/sensitive files in `assets-source/_private/` (gitignored, never committed).
3. Update `assets-source/manifest.csv` with `rights_ok`, `verified`, `alt`, `caption`, and `credit`.
4. Commit only processed, EXIF-stripped web assets under `public/images/<collection>/`.

## Deployment

Configured for static hosting (Cloudflare Pages, Netlify, or Vercel) with `npm run build` and output directory `dist`. See `.env.example` for environment variable names.
