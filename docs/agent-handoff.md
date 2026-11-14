# Agent handoff

DEVdots onboarding for the next contributor or agent. Read this top to bottom
before touching the tree.

## Repository state

- Destination: https://gitlab.com/bitzzdev/devdots
- Visibility: private
- Namespace: personal account `bitzzdev`
- Project ID: 88902409
- Production branch: `matugenExtended` (default branch), fast-forwarded to the dev work
- Pre-production branch: `dev`
- Website branch: `devdotsweb` = `dev` plus `website/` (see `docs/website.md`).
  Do not merge `devdotsweb` into `matugenExtended`; the production branch is
  dotfiles-only.
- `main`: untouched initial commit, unused for now.
- Source baseline: `bitzzdev/bitzdots`, branch `matugenExtended` @
  `e17f088eebec15e4125734028040ad3c24786be6` (copied verbatim into this repo,
  then merged into `dev`).
- License: DEVdots Custom License, copyright 2026 bitzzdev. Private use and
  modification free; public sharing requires credit; commercial use requires
  written permission and the agreed fee (one-time or periodic).

## What this tree is

Hyprland dotfiles + installer for Arch Linux only, with a matugen-driven
theming pipeline. Published externally as DEVdots; internally all paths use
the lowercase `devdots` name. See `README.md` for the user-facing overview and
`docs/architecture.md` for the system design.

## What landed on `dev`

- Full rebrand bitzdots/DEVos to DEVdots/devdots (code, configs, docs, URLs).
  A rebrand guard test fails the build if `bitzdots` reappears.
- Arch-only installer: checks `/etc/os-release`, refuses other distros, links
  the `devdots` CLI and bash aliases, seeds the `matugen` theme.
- New `SUPER + SHIFT + T` theme selector (`scripts/theme-selector.sh`) backed by
  directories under `~/Pictures/Wallpapers/<theme>/`, default theme `matugen`.
  OCR moved to `SUPER + SHIFT + O`.
- New `devdots` CLI (`setup`, `update`, `doctor`, `version`, `theme`) linked to
  `~/.local/bin/devdots`, plus bash parity for the fish `dev` helper and
  DEVdots aliases (`bash/devdots.bash`).
- `tests/run-tests.sh`: bash-based test suite (syntax, JSON/TOML, theme
  selector fixtures, sandboxed install, rebrand and Arch-only guards).
- `.circleci/config.yml` is staged for a standalone CircleCI pipeline
  (self-cloning over SSH), or for GitLab-CI-style runners once connected.
- GitHub metadata (`.github/`) and the wiki exports (`wiki/`, `wiki-content/`)
  removed; the project lives on GitLab.
- Docs rewritten for DEVdots and Arch-only support.

## Branch model

`dev` is pre-production. `matugenExtended` is production and the default branch.
`matugenExtended` was fast-forwarded to `dev` once locally green. Promote by
fast-forwarding `matugenExtended` to `dev` and pushing. Do not force-push
production. New work lands on `dev`; promote again only after checks pass.

## Verification status

- `bash tests/run-tests.sh` passes locally (9/9 groups) at the promoted commit.
- Website: `npm run build` in `website/` passes (Next.js 16.4.6, 6 static
  routes) with the dotfiles suite as prebuild; `X-Robots-Tag: noindex,
  nofollow`, `Referrer-Policy`, `/robots.txt` and meta robots verified with
  `next start` + curl. Vercel cloud build not yet run (no project linked).
- Installer was verified only in a sandboxed HOME with stubbed commands; no
  Docker or clean-machine verification exists in this environment.
- CircleCI has NOT run against this tree. CircleCI cannot check out a private
  GitLab repository, and create access to the only visible CircleCI org
  (`cicds`) was refused, so no pipeline exists yet. The repo ships a
  self-cloning `.circleci/config.yml` (validated with `circleci config
  validate`) that needs a project with write permission and a read-only
  GitLab deploy key stored as `GITLAB_DEPLOY_KEY`.
- `matugenExtended` was fast-forwarded to the dev work after the local suite
  passed (2ae1ee1). Promotion was authorized by the user.
- `main` is untouched.

## Promotion procedure (repeat this after each green dev cycle)

```bash
git fetch origin
git merge-base --is-ancestor origin/matugenExtended origin/dev  # must succeed
bash tests/run-tests.sh
git push origin dev:matugenExtended
```

Do not force-push production. If `matugenExtended` ever moves ahead of `dev`,
merge it back into `dev` first, then fast-forward again.

## Website (`devdotsweb` branch)

- The site lives in `website/` and ships on the `devdotsweb` branch, which
  tracks `dev` plus the website. See `docs/website.md`.
- Stack: Next.js 16.4.6, React 19.3.1, JetBrains Mono, no index anywhere
  (noindex meta, `X-Robots-Tag` header, `robots.txt` disallow).
- `/desktop` is a full-screen simulation of the actual dotfiles (waybar palette
  from `waybar/style.css`, kitty terminal, rofi launcher, SUPER+SHIFT+T theme
  picker, workspaces), driven by the real keybinds.
- The org name is a variable: `ORG_NAME` in `website/src/lib/site.js`,
  overridable with `NEXT_PUBLIC_ORG_NAME`. Currently `DEV`.
- Every Vercel build runs `bash ../tests/run-tests.sh && next build`
  (`website/vercel.json` buildCommand, `website/package.json` also has it as
  `prebuild`), so the site cannot deploy with a broken dotfiles tree.
- `scripts/sync-devdotsweb.sh` merges `dev` into `devdotsweb` and pushes; run
  it after pushing `dev` so the site always tracks the dotfiles.
- Deploys are intended to be Vercel builds of the `devdotsweb` branch with
  Root Directory `website`. No Vercel project for `devdots` was found under the
  `bitzzdev` account at build time; create it or point it at the branch, then
  confirm the build command runs the dotfiles suite.
- Wallpapers under `website/public/wallpapers/matugen/` are copies of the
  placeholder leaves*.png seeds, not final art.

## Open items for the user

- Final theme wallpapers for each theme directory (currently the `matugen`
  default is seeded with three placeholder wallpapers: leaves25.png,
  leaves11-dark.png, leaves-dark.png).
- Whether/when to create the DEVokay org, archive `bitzdots`, and go public.
- CircleCI execution: create a CircleCI project with write permission (or
  grant it on the `cicds` org), register a read-only GitLab deploy key on
  the project, set `GITLAB_DEPLOY_KEY`, and run the pipeline. Alternative:
  enable GitLab CI as the actual gate.
- Whether/when to delete or repurpose `main`.

## Constraints

- Repo is private. Do **not** publish, create the DEVokay org, archive
  `bitzdots`, or change visibility until explicitly asked.
- Do not make `main` anything production until explicitly decided.
- Prefer merging over rebasing/force-pushing.
