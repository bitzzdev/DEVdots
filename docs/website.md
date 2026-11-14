# DEVdots website

The website lives in `website/` on the `devdotsweb` branch. It is a Next.js
16 app styled to match the dotfiles: JetBrains Mono, the waybar palette from
`waybar/style.css`, and a section-based, line-separated layout.

## What the site contains

- `/` home with features and links.
- `/themes` the 9 seeded themes and their wallpapers.
- `/docs` docs rendered on the site: the index lists every `docs/*.md` file and
  each one opens at `/docs/<name>` with the markdown rendered from the repo
  file. Content is fetched at build time from the GitLab repository API using
  `GITLAB_PAT`; without a token the local `docs/` tree is used (local dev).
  Docs are edited in the repo only; the site shows changes on the next build.
- `/terms` plain-language terms for the project (the binding text is the repo
  LICENSE file, DEVdots Custom License: private use free, public sharing needs
  credit, commercial use needs permission and an agreed fee).
- `/license` the license summary, private/public/commercial rules, and the
  credit header every public redistribution must carry.
- `/keybinds` the full bind table transcribed from `hypr/keybinds.lua`.
- `/install` Arch-only install instructions.

The former `/desktop` virtual-desktop simulation has been removed; the real
experience is the dotfiles themselves, installed on Arch.

The site is private by default: every response carries
`X-Robots-Tag: noindex, nofollow`, `app/robots.ts` disallows everything, and
page metadata sets robots to noindex. The public release is a single
environment variable away (see below); no mass edits are needed.

## Public release flip

The site reads `NEXT_PUBLIC_PUBLIC_MODE` from `website/src/lib/site.js`:

- Unset or `false` (default): noindex headers, disallow-all robots, noindex
  metadata. Referrer-Policy stays on in both modes.
- `true`: the noindex header is dropped, `robots.ts` allows all crawlers, and
  metadata allows indexing.

Set it in Vercel Project Settings (or `.env` locally) when the project goes
public. `Referrer-Policy: no-referrer` remains enabled in both modes by
design.

## Org name as a variable

`website/src/lib/site.js` exports `ORG_NAME` (currently `DEV`). Change it there,
or set `NEXT_PUBLIC_ORG_NAME` in Vercel, when the project moves under the
DEVokay org or any future org. No other edits are needed.

## Building the website tests the dotfiles

`website/vercel.json` sets the build command to
`bash ../tests/run-tests.sh && next build`, and `website/package.json` has the
same suite as a `prebuild` hook. Every Vercel build therefore runs the full
dotfiles test suite (bash syntax, Python syntax, JSON/TOML, theme selector
fixtures, sandboxed install, rebrand and Arch-only guards) before the site is
deployed. A broken dotfiles tree fails the website build.

## Vercel setup

1. Import the GitLab project `bitzzdev/devdots` on Vercel.
2. Set Root Directory to `website`.
3. Set Framework Preset to Next.js (build command and output are detected).
4. Add environment variable `NEXT_PUBLIC_ORG_NAME=DEV` if you want to override
   the org name without touching code.
5. Add environment variable `GITLAB_PAT` (Production and Preview). It is a
   GitLab personal access token with read access to the repo, used only at
   build time to fetch `docs/*.md` from the repository API. It is never sent
   to the browser. Optional `GITLAB_PROJECT` and `DOCS_REF` override the
   defaults (`bitzzdev/devdots` and `devdotsweb`).
6. Deploy the `devdotsweb` branch. Production deploys track that branch.

## Local development

```bash
cd website
npm install
npm run dev      # http://localhost:3000, docs come from the local ../docs
npm run build    # runs tests/run-tests.sh, then next build
# with a token, the build fetches docs from GitLab instead:
GITLAB_PAT=glpat-... npm run build
```

## Keeping the site in sync with dev

After pushing `dev`, run:

```bash
bash scripts/sync-devdotsweb.sh
```

It merges the latest `dev` tip into `devdotsweb` and pushes, so the website
always reflects the current dotfiles. Vercel then rebuilds and reruns the
dotfiles suite.
