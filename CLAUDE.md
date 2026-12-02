# lauracarballo.com: content update

Laura's personal site (Next.js 12.3, React 17, deployed on Vercel). The site is being updated in phases, one session per phase. Each session runs one phase, opens its PR and stops for review.

## Sources

- **Agent plan:** https://claude.ai/artifact/CbRsg1ozfR5QUgN5xCN85L. A Claude Doc with the phases, inputs and guardrails summarised below.
- **Site review:** https://claude.ai/artifact/4w46E5cs8So6ySESGuhAyJ. The source of truth for all copy, also a Claude Doc. Laura still edits it.

Read both with the Claude Docs connector (`read` the doc, then its tab). Don't web-fetch them. Re-read the site review at the start of every phase and save it to `docs/site-review.md` as a local working copy.

**This repo is public. Never commit `docs/site-review.md` or any other part of the site review.** Besides the copy, it holds private notes (job search, employer, CV comparisons). `.gitignore` excludes the file; keep it that way. Copy only the site text that ships into the components, and never quote the review's other notes in commits or PR descriptions.

## Starting a phase

1. `git switch master && git pull`, then `git switch -c <phase branch>`.
2. `npm install` if `package.json` changed, then `npm run dev` (port 3000).
3. Do only that phase's changes (table below).

## Phases

| # | Branch | Changes | Done when |
|---|---|---|---|
| 1 | `fix/links-typos` | LinkedIn link → https://www.linkedin.com/in/laura-carballo/; remove the Twitter icon; footer "Build with NextJS" → "Built with Next.js"; every typo in the review's "Small polish" section; consistent spelling site-wide: Next.js, Node.js, AWS Lambda, Frontend | No "Small polish" typo remains |
| 2 | `content/hero-about` | Hero title "Product Engineer" plus the new subline; About page copy and header from the review; "Download CV" link beside "Get to know me" (it points to the PDF in phase 5) | Hero and About match the review word for word |
| 3 | `content/projects` | Featured Portfolio card first (Live demo → https://simplywall.st/portfolio/demo, image `public/portfolio-demo.*`, no Code link); family assistant card with no Code link, only if `public/family-assistant.*` exists; remove all six old cards (Bookshelf, Zapien, MotoAlcala and the three Frontend Mentor cards) and their screenshots from `public/` | Only the new cards remain; every link loads |
| 4 | `content/skills-writing-contact` | The review's 16 skills chips; "My Blog" → "Writing"; absolute month-year dates instead of "N days ago"; label the LogRocket post; under the contact form: "Based in the Algarve, Portugal (WET). Open to fully remote roles." | Same component styles; dates render as month and year |
| 5 | `seo/meta` | `<title>`, `description`, `og:url`, `og:description` and `og:image` from the review (`public/og-image.png`; if missing, make a plain 1200×630 image from the site's colours and fonts); remove the empty `twitter:site` and `keywords` tags; specific alt text on every image; JSON-LD `Person` (name, jobTitle, url, sameAs GitHub and LinkedIn); point Download CV at `public/laura-carballo-cv.pdf` | The rendered HTML has the title, description and image tags |

Phases build on each other. Start a phase only after the previous phase's PR is merged.

## Guardrails

- Content only: keep the existing layout, components, colours and fonts.
- Copy comes from the site review word for word. Where it gives options, take the recommended one. If the copy has an obvious typo, use it as written and mention it in the PR.
- One branch and PR per phase. Never push to `master` or deploy.
- No new dependencies without asking Laura.
- Don't change the contact form's submit logic or any environment variables.
- If an asset is missing, leave a `TODO(laura)` comment, note it in the PR, and carry on.
- Stop after opening the PR. Don't start the next phase.

## Before opening each PR

1. `npm run build` passes. There's no separate lint script; `next build` runs its own checks.
2. Every link on the changed pages returns 200 (checked with `curl`).
3. Screenshots of the changed pages at 1280px and 390px wide, from the dev server.
4. The PR description lists what changed, anything skipped and any `TODO(laura)`.

## Setup facts

- Node 24 locally; `package.json` pins `engines.node` to `24.x` for Vercel. Vercel deploys a preview for every PR and production from `master`.
- The homepage fetches dev.to posts at build time with `API_KEY`. It isn't set locally, so local builds skip those posts with a warning. Vercel has the key.
- The remote is SSH (`git@github.com:lauracarballo/lauracarballo.com.git`). The GitHub CLI isn't installed: push the branch and give Laura the `https://github.com/lauracarballo/lauracarballo.com/pull/new/<branch>` link plus a PR description to paste.
- New assets go in `public/`: `portfolio-demo.*`, `family-assistant.*`, `laura-carballo-cv.pdf`, `og-image.png`. As of Dec 2 2026 none of them exist.

## Out of scope

The master CV, archiving old GitHub repos, and writing new blog posts.
