import Link from 'next/link';
import { SITE_NAME, SITE_TAGLINE, REPO_URL, SUPPORTED_DISTRO } from '../src/lib/site';
import { THEMES } from '../src/lib/themes';

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero">
        <h1>{SITE_NAME}</h1>
        <p className="tagline">
          {SITE_TAGLINE} Dotfiles, installer, and the <code>devdots</code> CLI in one private
          repo, themed by matugen.
        </p>
        <div className="actions">
          <Link className="btn primary" href="/install">
            Install on Arch
          </Link>
          <Link className="btn" href="/desktop">
            Open the desktop
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>What is in the repo</h2>
        <div className="grid">
          <div className="card">
            <h3>One-in-all</h3>
            <p>Hyprland, waybar, rofi, kitty, fish, matugen, swaync and the update CLI, one installer away.</p>
          </div>
          <div className="card">
            <h3>Matugen M3 theming</h3>
            <p>Every theme is a wallpaper directory under ~/Pictures/Wallpapers; colors regenerate from the wallpaper.</p>
          </div>
          <div className="card">
            <h3>SUPER+SHIFT+T</h3>
            <p>Two-level rofi menu: pick a theme, then one of its 3 wallpapers. The single matugen code path applies it.</p>
          </div>
          <div className="card">
            <h3>{THEMES.length} seeded themes</h3>
            <p>matugen plus monokai family, catppuccin-mocha, matcha, dracula and nord, each with 3 wallpapers.</p>
          </div>
          <div className="card">
            <h3>{SUPPORTED_DISTRO}</h3>
            <p>The automated installer gates on /etc/os-release. Other distros are manual use only.</p>
          </div>
          <div className="card">
            <h3>Tested</h3>
            <p>The Vercel website build runs tests/run-tests.sh, so every deploy proves the dotfiles suite still passes.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Try the dotfiles as a virtual computer</h2>
        <p>
          The <Link href="/desktop">desktop simulation</Link> is a full-screen waybar desktop with the
          real keybinds: SUPER+SPACE launcher, SUPER+SHIFT+T theme selector, SUPER+E files, SUPER+P power,
          SUPER+T terminal, SUPER+F fullscreen, SUPER+1 to 0 workspaces, ESC to close.
        </p>
        <div className="theme-strip">
          {THEMES.map((t) => (
            <Link key={t.name} className="theme-chip" href={`/desktop?theme=${t.name}`}>
              {t.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Start here</h2>
        <div className="grid">
          <div className="card">
            <h3><Link href="/install">Install</Link></h3>
            <p>Arch-only installer, theme seeding, CLI and doctor.</p>
          </div>
          <div className="card">
            <h3><Link href="/themes">Themes</Link></h3>
            <p>The 9 seeded themes and their wallpapers.</p>
          </div>
          <div className="card">
            <h3><Link href="/keybinds">Keybinds</Link></h3>
            <p>Full bind table transcribed from hypr/keybinds.lua.</p>
          </div>
          <div className="card">
            <h3><a href={REPO_URL}>GitLab repo</a></h3>
            <p>Source of truth: configs, scripts, tests, CI.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
