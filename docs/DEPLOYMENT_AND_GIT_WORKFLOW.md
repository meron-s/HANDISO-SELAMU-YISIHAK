# DEPLOYMENT_AND_GIT_WORKFLOW.md

**Project:** Personal website for Dr. Selamu Yisihak Handiso
**Purpose:** Tells the building agent (and any human) exactly how to **commit, push and deploy one feature at a time**. The whole project must never be committed or pushed in a single step.
**Companion files:** `CLIENT_PERSONAL_PROFILE.md` · `WEBSITE_REQUIREMENTS.md` · `CONTENT_AND_ASSET_GUIDE.md` · `UIUX_PROMPT.md`

---

## 1. Core rules (non-negotiable)

1. **One feature = one branch = one pull request.** Never combine unrelated features.
2. **Never use `git add .` or `git add -A` as a first step.** Stage only the files that belong to the current feature (`git add <paths>` or `git add -p`).
3. **Never commit or push directly to `main`.** `main` changes only through a reviewed pull request.
4. **Never force-push** to `main`. Force-push to your own feature branch only with `--force-with-lease` and only if needed after a rebase.
5. **Every commit must build and lint.** No half-working commits; no "WIP" or "misc fixes".
6. **After finishing a feature, stop.** Push the feature branch, open the PR, post a summary, and **wait for the client's approval** before starting the next feature.
7. **Never commit private or sensitive files:** `.env*`, `assets-source/_private/`, ID or personal documents, original unprocessed photos, business cards, API keys.
8. **Never commit mockup-only text or images** (see Section 9 guard).
9. Keep commits small and meaningful: code, content, and assets go in **separate commits** within the feature.

---

## 2. Repository setup

### 2.1 Repository

- Name suggestion: `selamu-handiso-website` (private until launch; public or private after, client decides).
- Default branch: `main` (protected).
- Optional long-lived branch: none. Use **trunk-based development** with short-lived feature branches.

### 2.2 Initial structure (committed in the first PR only)

```
.github/
  workflows/ci.yml
  pull_request_template.md
  CODEOWNERS            (optional)
docs/                   ← the four spec files live here
  CLIENT_PERSONAL_PROFILE.md
  WEBSITE_REQUIREMENTS.md
  CONTENT_AND_ASSET_GUIDE.md
  UIUX_PROMPT.md
  DEPLOYMENT_AND_GIT_WORKFLOW.md
scripts/
  check-forbidden.mjs
src/ ...                ← app code, added feature by feature
content/ ...            ← structured content, added feature by feature
public/ ...             ← processed, public-safe assets only
.gitignore
.gitattributes
README.md
package.json
```

### 2.3 `.gitignore` (minimum)

```gitignore
# dependencies and build
node_modules/
dist/
.astro/
.next/
.output/
coverage/

# secrets and local config
.env
.env.*
!.env.example
*.pem
*.key

# private and raw assets
assets-source/
assets-processed/_tmp/
**/_private/
*.psd
*.ai
*.zip
*.heic

# OS and editor
.DS_Store
Thumbs.db
.idea/
.vscode/*
!.vscode/extensions.json

# reports
lighthouse-report/
visual-diff/
```

### 2.4 Large files

- **Do not commit original photos or scans.** Keep `assets-source/` outside Git (cloud folder or private storage).
- Commit **only processed web assets** (AVIF/WebP/JPEG at the agreed sizes) in `public/images/{collection}/...`.
- If the client wants originals versioned, use **Git LFS** in a separate private repo or bucket. `.gitattributes` for LFS-tracked processed masters (optional):

```gitattributes
*.psd filter=lfs diff=lfs merge=lfs -text
*.tif filter=lfs diff=lfs merge=lfs -text
```

- Keep each committed image under ~400 KB (hero under 150 KB), each PDF under 5 MB.

---

## 3. Branching and naming

### 3.1 Branch names

`{type}/{short-feature-name}` in lowercase with hyphens.

| Type                    | Use for                                      | Example                          |
| ----------------------- | -------------------------------------------- | -------------------------------- |
| `feat`                  | New user-visible feature or page section     | `feat/home-hero`                 |
| `content`               | Adding or editing text/data (no code change) | `content/achievements-wrcc-2021` |
| `assets`                | Adding processed images/documents            | `assets/gallery-batch-1`         |
| `fix`                   | Bug fix                                      | `fix/nav-scrollspy-offset`       |
| `style`                 | Visual tweaks to match the mockup            | `style/hero-spacing`             |
| `perf` / `a11y` / `seo` | Optimization passes                          | `perf/hero-image-preload`        |
| `chore` / `ci` / `docs` | Tooling, workflows, documentation            | `chore/repo-setup`               |
| `hotfix`                | Urgent production fix                        | `hotfix/contact-form-endpoint`   |

### 3.2 Commit messages (Conventional Commits)

Format: `type(scope): imperative summary` (≤ 72 characters), blank line, optional body explaining _why_.

Types: `feat`, `fix`, `content`, `assets`, `style`, `refactor`, `perf`, `a11y`, `seo`, `test`, `docs`, `chore`, `ci`.

Examples:

```
feat(home-hero): build hero layout with chip, headline and CTA buttons
style(home-hero): match H1 width to mockup (574 px at 1440)
assets(home-hero): add optimized cut-out portrait (webp, avif)
content(home-hero): add production copy for subhead and stat strip
a11y(header): add skip link and focus styles to nav
```

Rules: one logical change per commit; no mixed scopes; no issue numbers required but welcome (`Refs #12`).

### 3.3 Merge strategy

- **Squash merge** feature PRs into `main` with a clean title (e.g., `feat(home-hero): hero section matching mockup (#3)`).
- Delete the feature branch after merge.
- Tag releases on `main` (Section 8).

---

## 4. Feature roadmap (the order of branches)

Work strictly in this order. Each row is its own branch and PR. Do not start the next until the previous PR is approved and merged (unless the client explicitly allows parallel work).

| #   | Branch                            | Scope                                                                                       | Depends on | Done when                                             |
| --- | --------------------------------- | ------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------- |
| 0   | `chore/repo-setup`                | Repo, tooling, lint/format/commit hooks, CI, README, docs folder, `.gitignore`, PR template | none       | CI green on empty app                                 |
| 1   | `feat/design-tokens`              | Colors, typography, spacing, shadows, global styles, fonts                                  | 0          | Tokens page renders; matches `UIUX_PROMPT.md` Part C  |
| 2   | `feat/layout-header-footer`       | Floating nav pill, logo SVG, "Let's Connect", footer, skip link, layout shell               | 1          | Header/footer match mockup at 1440; mobile menu works |
| 3   | `feat/home-hero`                  | Hero section, stat strip, quote card, decorative SVG layers                                 | 2          | Hero visual QA passes                                 |
| 4   | `feat/home-about`                 | About block, tilted photo frame, info card                                                  | 3          | Section matches mockup                                |
| 5   | `feat/home-expertise`             | Five icon tiles + ornament                                                                  | 4          | Hover and focus states done                           |
| 6   | `feat/home-achievements`          | Gold card, quote panel with faded photo                                                     | 5          | Quote is exact and sourced                            |
| 7   | `feat/home-research-impact`       | Research and China-Africa cards, Africa map with arcs                                       | 6          | Animated arcs, reduced-motion safe                    |
| 8   | `feat/home-gallery-cta`           | Gallery strip, CTA block, lightbox hook                                                     | 7          | Four real photos or removed tiles                     |
| 9   | `feat/page-about`                 | About page, bio, education, values                                                          | 2          | Content approved                                      |
| 10  | `feat/page-experience`            | Timeline + Teaching & Engineering (collections 01, 02)                                      | 9          | Only approved entries                                 |
| 11  | `feat/page-research`              | Themes, verified publications, Talks & Events (collection 03)                               | 10         | Links tested                                          |
| 12  | `feat/page-achievements`          | Awards + Certificates viewer (collections 04, 05)                                           | 11         | Certificates redacted as approved                     |
| 13  | `feat/page-impact`                | Collaboration map, programs, partners (collection 06)                                       | 12         | No unapproved logos                                   |
| 14  | `feat/page-gallery`               | Filterable gallery, lightbox                                                                | 13         | Keyboard and touch work                               |
| 15  | `feat/page-contact`               | Contact form, spam protection, delivery                                                     | 2          | Test submission received                              |
| 16  | `feat/cv-download`                | Corrected CV PDF and download button                                                        | 10         | Client approves PDF                                   |
| 17  | `seo/structured-data`             | Metadata, Open Graph, JSON-LD, sitemap, robots                                              | 16         | Validators pass                                       |
| 18  | `feat/i18n-scaffold` _(optional)_ | Language switcher, ZH/AM ready                                                              | 17         | Client confirms languages                             |
| 19  | `a11y/full-pass`                  | Accessibility fixes and audit                                                               | 17         | WCAG 2.2 AA checks pass                               |
| 20  | `perf/full-pass`                  | Image, font, JS optimization                                                                | 19         | Lighthouse mobile ≥ 90                                |
| 21  | `chore/deploy-config`             | Hosting config, headers, redirects, env example                                             | 20         | Preview and production deploys work                   |
| 22  | Release `v1.0.0`                  | Tag and launch                                                                              | 21         | Client sign-off                                       |

**Content and assets** for each feature are committed in the same branch as separate commits (`content(...)`, `assets(...)`). If the client supplies a large content batch later, use dedicated `content/...` or `assets/...` branches.

---

## 5. Daily workflow for every feature (copy these steps)

```bash
# 1. Start clean from main
git switch main
git pull --ff-only
git status                       # must be clean

# 2. Create the feature branch
git switch -c feat/home-hero

# 3. Do the work, then review exactly what changed
git status
git diff --stat

# 4. Stage ONLY this feature's files, in logical commits
git add src/components/hero/ src/styles/hero.css
git diff --cached --stat         # verify nothing unrelated is staged
git commit -m "feat(home-hero): build hero layout with chip, headline and CTA buttons"

git add public/images/01-professional-profile/portrait-formal/
git commit -m "assets(home-hero): add optimized cut-out portrait (webp, avif)"

git add content/home/hero.json
git commit -m "content(home-hero): add production copy for subhead and stat strip"

# 5. Run checks locally (must pass before pushing)
npm run lint && npm run typecheck && npm run build && npm run check:forbidden

# 6. Push the feature branch only
git push -u origin feat/home-hero

# 7. Open a pull request (GitHub CLI)
gh pr create --base main --head feat/home-hero \
  --title "feat(home-hero): hero section matching mockup" \
  --body-file .github/pull_request_template.md

# 8. STOP. Wait for review, preview deploy and approval.
```

**After approval (done by the client/maintainer in GitHub):** squash-merge, delete branch. Then:

```bash
git switch main && git pull --ff-only
git branch -d feat/home-hero
```

### 5.1 Handling changes requested in review

- Add new commits to the same branch (`fix(home-hero): ...`, `style(home-hero): ...`) and push again.
- To tidy history before merge, `git rebase -i main` then `git push --force-with-lease` (feature branch only).

### 5.2 Keeping a branch up to date

```bash
git fetch origin
git rebase origin/main
# resolve conflicts, then
git push --force-with-lease
```

### 5.3 Undoing mistakes safely

| Situation                              | Command                                                                                                                                                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unstaged wrong file                    | `git restore --staged <file>`                                                                                                                                                                                                        |
| Discard local edits to a file          | `git restore <file>`                                                                                                                                                                                                                 |
| Last commit message wrong (not pushed) | `git commit --amend`                                                                                                                                                                                                                 |
| Committed a secret or private file     | **Stop.** Do not just delete it. Rotate the secret, remove it with `git rm --cached`, rewrite history on the feature branch (`git filter-repo` or interactive rebase) before pushing; if already pushed, tell the client immediately |
| Bad merge on `main`                    | `git revert -m 1 <merge-sha>` via a new PR                                                                                                                                                                                           |

---

## 6. Local guardrails (hooks)

Install **Husky + lint-staged + commitlint** in `chore/repo-setup`.

**Pre-commit:** lint-staged runs formatters and linters only on staged files, and blocks forbidden paths.

```json
// package.json (excerpt)
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "build": "astro build",
    "check:forbidden": "node scripts/check-forbidden.mjs",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx,astro,js,jsx,json,md,css}": ["prettier --write"],
    "*.{ts,tsx,astro,js,jsx}": ["eslint --fix"]
  }
}
```

**Commit-msg:** commitlint enforces Conventional Commits.

```js
// commitlint.config.cjs
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'content',
        'assets',
        'style',
        'refactor',
        'perf',
        'a11y',
        'seo',
        'test',
        'docs',
        'chore',
        'ci',
        'revert',
      ],
    ],
    'header-max-length': [2, 'always', 72],
  },
};
```

**Pre-push:** run the build and the forbidden-content check; block pushes to `main`.

```bash
# .husky/pre-push
branch=$(git rev-parse --abbrev-ref HEAD)
if [ "$branch" = "main" ]; then
  echo "Direct pushes to main are blocked. Use a feature branch and a PR."; exit 1
fi
npm run build && npm run check:forbidden
```

---

## 7. Continuous integration (GitHub Actions)

`.github/workflows/ci.yml` runs on every pull request and on `main`.

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build
      - run: npm run check:forbidden # blocks mockup-only text, [CONFIRM], preview mode
      - name: Link check (internal)
        run: npx --yes linkinator ./dist --recurse --skip "^https?://"
      - name: Lighthouse CI
        run: npx --yes @lhci/cli autorun
        continue-on-error: false
```

**Forbidden-content guard (`scripts/check-forbidden.mjs`):**

```js
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const banned = [
  'FIDELITY_PREVIEW=true',
  'PREVIEW — NOT FOR PUBLICATION',
  'Gold Medalist',
  'World Robot Skill Competition',
  '18+ Years',
  'Doctoral Graduation Ceremony',
  'Zenodo, 2022',
  '[CONFIRM',
  'Lorem ipsum',
  'SCI, SSCI',
  'kinder-und-jugendreitverein',
  'lowkeywebdesign',
];

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let failed = false;
for (const file of walk('dist').filter((f) => /\.(html|js|json|xml|txt|css)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  for (const phrase of banned) {
    if (text.includes(phrase)) {
      console.error(`✖ "${phrase}" found in ${file}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('✔ Forbidden-content check passed');
```

Update the list as the client resolves items (for example, remove "SCI, SSCI" from the list only if evidence is supplied and the claim is approved).

**Branch protection on `main` (set in GitHub settings):**

- Require a pull request before merging, at least 1 approval.
- Require status checks: `verify` must pass.
- Require branches to be up to date; block force pushes; restrict deletions.
- Require conversation resolution.

---

## 8. Pull request template

`.github/pull_request_template.md`

```markdown
## Feature

<!-- e.g., feat/home-hero: Hero section -->

## What changed

-

## Screenshots (desktop 1440 / tablet 768 / mobile 390)

<!-- attach; include side-by-side with the mockup for visual features -->

## Content and asset checks

- [ ] Only approved/verified claims (see CONTENT_AND_ASSET_GUIDE.md §9)
- [ ] No mockup photos or mockup-only text
- [ ] Images optimized, alt text and captions present, rights confirmed
- [ ] No private files, secrets or originals committed

## Quality checks

- [ ] `npm run lint`, `typecheck`, `build`, `check:forbidden` pass
- [ ] Lighthouse mobile ≥ 90 for this page (if page-level)
- [ ] Keyboard and screen-reader spot check
- [ ] Preview deployment tested

## Open questions for the client

-
```

---

## 9. Deployment

### 9.1 Recommended hosting

**Cloudflare Pages** (fast CDN, free tier, good global reach including Africa). Alternatives: **Netlify** or **Vercel**. Pick one; the steps below are the same in spirit.

### 9.2 Environments

| Environment    | Source                   | URL                                       | Purpose                         |
| -------------- | ------------------------ | ----------------------------------------- | ------------------------------- |
| **Preview**    | Each pull request branch | auto-generated `*.pages.dev` (or similar) | Review one feature in isolation |
| **Production** | `main`                   | custom domain `[CONFIRM domain]`          | Live site                       |

Optional: `staging` environment from a protected `staging` branch if the client wants a pre-launch rehearsal.

### 9.3 Setup steps (done once, in `chore/deploy-config` and the hosting dashboard)

1. Connect the GitHub repository to the hosting provider.
2. Build command: `npm run build`; output directory: `dist` (Astro) or the framework default.
3. Set Node version (20) in the provider settings.
4. Add environment variables in the provider dashboard (never in the repo). Provide `.env.example` with names only:
   ```
   CONTACT_FORM_ENDPOINT=
   CONTACT_TO_EMAIL=
   TURNSTILE_SITE_KEY=
   TURNSTILE_SECRET_KEY=
   PUBLIC_SITE_URL=
   ```
5. Enable **preview deployments for pull requests** only (not for every push on every branch if the provider supports restriction).
6. Add the custom domain, enable HTTPS and HSTS; set `www` → apex (or reverse) redirect.
7. Add security headers via `_headers` (Cloudflare/Netlify) or `vercel.json`:
   ```
   /*
     X-Content-Type-Options: nosniff
     X-Frame-Options: DENY
     Referrer-Policy: strict-origin-when-cross-origin
     Permissions-Policy: camera=(), microphone=(), geolocation=()
     Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com; connect-src 'self'
   ```
   (Adjust CSP for the chosen form provider and analytics.)
8. Add caching rules: immutable cache for hashed assets; short cache for HTML.
9. Configure analytics (privacy-friendly) after consent decisions.

### 9.4 Release process

1. Make sure all roadmap PRs through #21 are merged and the final QA checklist passes (`WEBSITE_REQUIREMENTS.md` §13 and `UIUX_PROMPT.md` Part J).
2. Create a release PR only if there are last-minute changes; otherwise tag `main`.
3. Tag and publish:
   ```bash
   git switch main && git pull --ff-only
   git tag -a v1.0.0 -m "Launch: personal website v1.0.0"
   git push origin v1.0.0
   gh release create v1.0.0 --title "v1.0.0" --notes "Initial public launch"
   ```
4. Verify production: pages load, forms deliver, CV downloads, sitemap/robots accessible, social share card renders, analytics events fire.
5. Archive important source URLs (press articles) used for verification.

### 9.5 Rollback

- Hosting dashboard: redeploy the previous successful production deployment (instant).
- Git: `git revert <merge-sha>` through a PR; never rewrite `main` history.
- Hotfix flow: branch `hotfix/...` from `main`, small commit, PR with expedited review, merge, tag `v1.0.1`.

### 9.6 Post-launch updates

New content follows the same per-feature flow: `content/new-event-2027-03` or `assets/gallery-batch-2`, one PR each, preview, approve, merge, auto-deploy.

---

## 10. Agent operating procedure (what the building agent must do every time)

1. Read the four spec files in `docs/`.
2. Confirm the **current feature** and its branch name from Section 4 (if unclear, ask the client one short question).
3. Create the branch from an up-to-date `main`.
4. Implement only that feature; commit in small, logical steps (code, content, assets separate).
5. Run lint, typecheck, build and the forbidden-content check.
6. Capture screenshots (1440, 1024, 768, 390) and, for visual features, the diff against the mockup.
7. Push the feature branch; open the PR with the template filled.
8. Post a short summary: what was built, what content is pending confirmation, what the client must review.
9. **Stop and wait.** Do not begin the next feature, and do not merge your own PR unless the client explicitly instructs it.
10. After merge, update the roadmap table (checkbox or `docs/PROGRESS.md`) in the _next_ feature PR or a small `docs/progress` PR.

**If the agent is ever asked to "commit and push everything":** refuse that scope, explain the per-feature rule, and propose the next feature branch instead.

---

## 11. Quick reference

| Do                                                | Don't                                              |
| ------------------------------------------------- | -------------------------------------------------- |
| `git add src/components/hero/`                    | `git add .` or `git add -A`                        |
| `git push -u origin feat/home-hero`               | `git push origin main`                             |
| `git push --force-with-lease` on a feature branch | `git push --force` on `main`                       |
| Commit processed, optimized images                | Commit originals, scans or `_private` files        |
| Keep secrets in hosting env vars                  | Put keys in code or `.env` committed to Git        |
| Squash-merge a reviewed PR                        | Merge with failing checks                          |
| One feature per PR                                | A giant "initial commit" containing the whole site |

---

_End of document._
