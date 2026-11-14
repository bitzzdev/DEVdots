import { SITE_NAME, REPO_URL, SUPPORTED_DISTRO, ORG_NAME, IS_PUBLIC } from '../../src/lib/site';

export const metadata = {
  title: 'Install · DEVdots',
  description:
    'Install DEVdots on Arch Linux: clone, run ./install.sh, pick a theme with SUPER+SHIFT+T.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

export default function InstallPage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/INSTALL</div>
        <div className="notice">
          The automated installer supports {SUPPORTED_DISTRO} only. It gates on
          <code>/etc/os-release</code>. On anything else, use the configs manually.
        </div>
        <pre className="block">{`git clone ${REPO_URL}
cd devdots
./install.sh`}</pre>
        <p>
          The installer links Hyprland, waybar, rofi, kitty, fish, swaync, matugen and friends,
          adds the <code>devdots</code> CLI plus bash and fish aliases, and seeds{' '}
          <code>~/Pictures/Wallpapers/</code> with 3 wallpapers for each of the 9 themes.
        </p>
      </section>
      <section>
        <h2 className="section-title">/AFTER_INSTALL</h2>
        <table className="kb">
          <tbody>
            <tr>
              <td className="bind">SUPER + SHIFT + T</td>
              <td>Theme selector: pick a theme, then one of its wallpapers</td>
            </tr>
            <tr>
              <td className="bind">SUPER + SHIFT + W</td>
              <td>Wallpaper selector</td>
            </tr>
            <tr>
              <td className="bind">devdots update</td>
              <td>Pull and re-link the dotfiles from the CLI</td>
            </tr>
            <tr>
              <td className="bind">devdots doctor</td>
              <td>Check links, services and theme state</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2 className="section-title">/ABOUT_THIS_SITE</h2>
        <p>
          This website is part of the {ORG_NAME}dots repo on the <code>devdotsweb</code> branch.
          Its Vercel build runs the dotfiles test suite (tests/run-tests.sh) before building, so a
          broken dotfiles tree cannot deploy. The site is private and sends noindex, nofollow.
        </p>
      </section>
    </div>
  );
}
