import Link from 'next/link';
import { SITE_NAME, SITE_TAGLINE, REPO_URL, SUPPORTED_DISTRO } from '../src/lib/site';
import { THEMES } from '../src/lib/themes';

const CARDS = [
  {
    title: 'Themes',
    href: '/themes',
    desc: 'Nine seeded themes, each one a wallpaper folder. Colors regenerate from the wallpaper through matugen.',
    code: 'SUPER+SHIFT+T',
    codeNote: '# pick a theme, then a wallpaper',
  },
  {
    title: 'Docs',
    href: '/docs',
    desc: 'Every guide and reference, kept in the repo and rendered here. Edit the file, the site follows.',
    code: 'docs/',
    codeNote: '17 files, one source of truth',
  },
  {
    title: 'Keybinds',
    href: '/keybinds',
    desc: 'The full bind table, transcribed straight from the Hyprland config. No guessing while you learn it.',
    code: 'hypr/keybinds.lua',
    codeNote: '# the whole table, on one page',
  },
  {
    title: 'Install',
    href: '/install',
    desc: 'One script does the lot: packages, configs, theme seeding and the devdots CLI, gated to Arch.',
    code: './install.sh',
    codeNote: '# Arch and Arch-based only',
  },
];

const FEATURES = [
  ['Any wallpaper', 'matugen regenerates the whole Material 3 palette from whatever image you point it at, so a theme is just a folder of wallpapers.'],
  ['Nine seeded themes', 'matugen, the monokai family, catppuccin-mocha, matcha, dracula and nord ship ready, each with three wallpapers.'],
  ['One installer', 'Packages, configs, theme seeding, the devdots CLI and a doctor command, all from a single script.'],
  ['Tested on every deploy', 'The website build itself runs the dotfiles test suite, so a broken config cannot reach the site.'],
  [SUPPORTED_DISTRO, 'The installer checks /etc/os-release and stops on anything else. Other distros are manual use only.'],
];

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero">
        <h1>The all-in-one Arch rice</h1>
        <p className="tagline">
          <span>{SITE_TAGLINE} Dotfiles, installer and the <code>devdots</code> CLI live together, themed by matugen.</span>{' '}
          <span>Install once on Arch, then switch the whole desktop with one keybind.</span>
        </p>
        <div className="actions">
          <Link className="btn primary" href="/install">
            Install on Arch
          </Link>
          <Link className="btn" href="/themes">
            Browse themes
          </Link>
        </div>
      </section>

      <section>
        <div className="cards">
          {CARDS.map((card) => (
            <Link key={card.title} className="card" href={card.href}>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <pre className="card-code">
                <span className="card-note">{card.codeNote}</span>
                {card.code}
              </pre>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">What is {SITE_NAME}?</div>
        <p>
          {SITE_NAME} is a complete Arch Linux desktop in one repository: Hyprland, waybar, rofi,
          kitty, fish, swaync, matugen and the update CLI, wired together and tested. Read the{' '}
          <Link href="/docs">docs</Link> or go straight to the{' '}
          <a href={REPO_URL}>repo on GitLab</a>.
        </p>
        <ul className="features">
          {FEATURES.map(([lead, rest]) => (
            <li key={lead}>
              <strong>{lead}:</strong> {rest}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="section-title">Get started</div>
        <p>
          Clone the repo and run the installer. It seeds every theme, sets up the CLI and checks
          the result with <code>devdots doctor</code>.
        </p>
        <pre className="block">{`git clone https://gitlab.com/bitzzdev/devdots.git
cd devdots
./install.sh          # Arch and Arch-based distros
devdots doctor        # check the installed setup`}</pre>
        <p>
          Then press <code>SUPER+SHIFT+T</code> and pick a theme. Everything colors itself from
          the wallpaper you choose.
        </p>
      </section>

      <section>
        <div className="section-title">The repo in numbers</div>
        <div className="stats">
          <div>
            <div className="stat-num">{THEMES.length}</div>
            <div className="stat-label">seeded themes</div>
          </div>
          <div>
            <div className="stat-num">{THEMES.length * 3}</div>
            <div className="stat-label">wallpapers</div>
          </div>
          <div>
            <div className="stat-num">9</div>
            <div className="stat-label">test groups</div>
          </div>
          <div>
            <div className="stat-num">17</div>
            <div className="stat-label">docs pages</div>
          </div>
        </div>
        <p className="dim">
          Every number here is a fact of the repo, re-checked on each deploy by the test suite.
        </p>
      </section>

      <section>
        <div className="section-title">Start here</div>
        <p>
          Pick your entry point: install the whole setup, browse what the themes look like, learn
          the binds, or read the docs first. The repo is under development and releases soon.
        </p>
        <div className="actions">
          <Link className="btn primary" href="/install">
            Install
          </Link>
          <Link className="btn" href="/themes">
            Themes
          </Link>
          <Link className="btn" href="/keybinds">
            Keybinds
          </Link>
          <Link className="btn" href="/docs">
            Docs
          </Link>
        </div>
      </section>
    </div>
  );
}
