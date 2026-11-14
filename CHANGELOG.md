# Changelog

## [Unreleased]

### Added
- Documentation rendered on the site: `/docs` lists every `docs/*.md` file and
  each one opens at `/docs/<name>` with the markdown rendered from the repo
  file. Content is fetched at build time from the GitLab repository API using
  a `GITLAB_PAT` (server-only env var, set in Vercel); without a token builds
  fall back to the local `docs/` tree. Docs stay managed in the repo only,
  and each rendered page links to its source file on GitLab.
- Terms and License pages written for the DEVdots Custom License: private use
  and modification free, public sharing requires credit, commercial use
  requires written permission and the agreed fee.
- Responsive design across every page: single-column grids, stacked tables and
  full-width buttons on small screens; the layout holds from phones to wide
  monitors.
- Theme switching from the site navbar. A ThemeProvider context drives the
  accent color on every page, and the navbar dropdown shows live swatches for
  the selected theme.
- Monokai is now the default theme on the web; matugen moved second in the
  list.
- Section-based redesign of the site: terminal-style section headers
  (`/WHAT_IS_IN_THE_REPO`, `/START_HERE` and friends), line-separated
  sections, and terminal command blocks.
- Home page rebuilt in the product-landing order of opencode.ai, with the
  site's own text: hero, link cards, what-is section, get-started commands,
  repo stats and a final start-here row.
- Site frame rebuilt like opencode.ai: a fixed numbered sidebar ([01] Themes
  through [06] License plus GitLab) on wide screens, and a top bar with a
  full-width menu sheet on phones. The waybar-style navbar is gone.
- Public release flip: set `NEXT_PUBLIC_PUBLIC_MODE=true` in Vercel and the
  site allows indexing (headers, `app/robots.ts` and metadata all flip).
  Going public needs no other code change.

### Removed
- The `/desktop` virtual-desktop simulation, its component, the self-hosted
  Nerd Font and the bundled wallpaper copies. The website now documents the
  dotfiles instead of simulating them; theme chips link to `/themes`.

### Changed
- License switched from MIT to the DEVdots Custom License: private use and
  modification are free; public sharing must credit the project, link to the
  original repository and keep the license notice; commercial use is
  prohibited without prior written permission and the agreed fee (one-time
  or periodic, as set by the developer). The license and terms pages and the
  README badge reflect the new license.
- The footer now reads "under development, releasing soon" with links to Docs,
  Terms, License and GitLab, replacing the private-repo note.
- Link hover no longer strikes text through; links highlight on hover.
- The site navbar no longer shows time, network, volume or battery modules.
- The site navbar drops the desktop link and no longer special-cases any
  route: it renders on every page.
- Real wallpapers load through `next/image` sized to the viewport, so phones
  and laptops each fetch a right-sized variant instead of the raw PNG.
- Website vercel.json keeps only the build command; indexing headers moved to
  `next.config.mjs` so they respond to `NEXT_PUBLIC_PUBLIC_MODE`.

### Added (earlier in Unreleased)
- Website on the `devdotsweb` branch (`website/`, Next.js 16): JetBrains Mono,
  waybar-style navbar/menus/buttons, a `/desktop` full-screen simulation of the
  actual dotfiles driven by the real keybinds, plus `/themes`, `/keybinds` and
  `/install` pages. The org name is a variable (`NEXT_PUBLIC_ORG_NAME`, default
  `DEV`). The site is private: noindex meta, `X-Robots-Tag` header and
  `robots.txt` disallow. The Vercel build command runs
  `tests/run-tests.sh` before `next build`, so building the website tests the
  dotfiles CI. `scripts/sync-devdotsweb.sh` merges `dev` into `devdotsweb` so
  the site always tracks the dotfiles.
- Theme selector on `SUPER + SHIFT + T`: a two-level Rofi menu (themes, then that theme's wallpapers)
  backed by directories under `~/Pictures/Wallpapers/<theme>/`. The installer seeds the default
  `matugen` theme with three wallpapers. Custom wallpaper entries route to the existing picker.
- Added monokai theme with three wallpapers, plus the monokai family
  (`monokai-pro`, `monokai-remastered`, `monokai-dimmed`), and four more
  palettes (`catppuccin-mocha`, `matcha`, `dracula`, `nord`), all seeded by the installer.
- `devdots` CLI with `setup`, `update`, `doctor`, `version` and `theme` subcommands, linked into
  `~/.local/bin/devdots` by the installer. `devdots theme` opens the theme selector.
- Bash parity for the `dev` helper and DEVdots aliases (`bash/devdots.bash`), with the same
  `dev setup`, `dev update-dots` and `dev doctor` commands as the fish shell version.
- `tests/run-tests.sh`: automated checks (bash syntax, Python syntax, JSON/TOML validation,
  theme-selector fixtures, sandboxed install, rebrand guards, Arch-only guard).
- CircleCI configuration that runs `tests/run-tests.sh`.
- Arch-only installer: detects Arch Linux via `/etc/os-release`, refuses to run elsewhere, links
  the `devdots` CLI and bash aliases, seeds the default theme, and reports clear errors.

### Changed
- Rebranded the project from bitzdots/DEVos to DEVdots (`devdots` for paths). All docs, scripts,
  configs and URLs updated; the project now lives at `https://gitlab.com/bitzzdev/devdots`.
- `SUPER + SHIFT + T` now opens the theme selector. OCR moved to `SUPER + SHIFT + O`
  (`eink-ocr` unchanged). The wallpaper picker stays on `SUPER + SHIFT + W`.
- The default branch is `matugenExtended` (production). Development happens on `dev` and is
  promoted to `matugenExtended` after CI passes.
- Documentation rewritten for DEVdots: Arch-only installation, theme system, keybindings, FAQ.
- Quick Shelf integration documentation kept from the matugenExtended branch.

### Removed
- GitHub-specific files (`.github/` workflows, templates, funding) since the project is on GitLab.
- `wiki/` and `wiki-content/` (duplicated GitHub wiki exports).
- Support for Fedora, Debian/Ubuntu and NixOS in the automated installer (manual use remains
  possible but is unsupported).

### Added (Quick Shelf, pre-existing Unreleased entries)
- Added `qs` shell alias and `dev shelf ratio` and `dev shelf view` commands.
- Added 1:1 default floating window geometry (`640x640`) for Quick Shelf in Hyprland rules.
- Added automatic process restart and desktop update notification in `fetch-quick-shelf.sh`.
- Added a Matugen template that generates the Quick Shelf palette at
  `~/.config/quick/shelf/colors.css`.
- Added Quick Shelf to the theme reload sequence when it is running.
- Quick Shelf terminal integration: App shortcut storage and image drop shelf
  with instant thumbnail preview and two-way drag-and-drop.
- Precompiled binary fetcher script `scripts/fetch-quick-shelf.sh` for
  installing release binaries without compiling locally.
- DEVos shelf commands for fetching, updating, checking, toggling, and
  starting the terminal shelf.
- Interactive Waybar module for Quick Shelf item counts and toggle actions.
- Hyprland floating window rule and `SUPER + D` toggle binding.
- Terminal shelf fallback status for systems before the binary is fetched.
- CircleCI validation for configuration scripts and shell syntax.

### Changed
- Documented that Quick Shelf consumes the current Matugen palette directly
  and can be riced independently through its isolated config directory.
- Documented Quick Shelf in the theming pipeline and repository layout.
- Standardized documentation and documented XDG and wallpaper environment
  variables.
- Updated `install.sh` with Quick Shelf script links and executable permissions.
- Moved Quick Shelf configuration and generated theme files to
  `~/.config/quick/shelf/`.
- Made the shelf a terminal UI launched through the existing Waybar and
  Hyprland bindings.
