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

## Deployment (Vercel)

The repository is pre-configured for **Vercel** static hosting via `vercel.json`:

- **Framework preset:** `astro` (`output: 'static'`)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Canonical URL:** Uses `PUBLIC_SITE_URL` if set, otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (default fallback: `https://selamu-handiso.vercel.app`)
- **Security & cache headers:** Configured in `vercel.json` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Robots-Tag: noindex, nofollow` on `/tokens`, and immutable caching for `/_astro/*`, `/fonts/*`, `/images/*`)

### Connecting & Deploying to Vercel

1. Import the GitHub repository (`meron-s/HANDISO-SELAMU-YISIHAK`) in Vercel Dashboard -> **Add New Project** (or run `npx vercel` / `npx vercel --prod` locally).
2. Add optional environment variables in **Project Settings -> Environment Variables** (see `.env.example`):
   - `PUBLIC_SITE_URL` — optional custom domain URL (leave unset to use Vercel's generated `.vercel.app` domain).
   - `PUBLIC_CONTACT_FORM_ENDPOINT` — optional form endpoint; when omitted, `/contact` uses the verified direct mail intake fallback.
3. Merge approved PRs into `main` to trigger production deployments, then tag the release:

```bash
git switch main && git pull --ff-only
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```
