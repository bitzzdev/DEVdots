import Link from 'next/link';
import { THEMES } from '../../src/lib/themes';
import { IS_PUBLIC } from '../../src/lib/site';

export const metadata = {
  title: 'Themes · DEVdots',
  description:
    'The 9 themes the DEVdots installer seeds under ~/Pictures/Wallpapers, each with 3 wallpapers, applied by matugen through SUPER+SHIFT+T.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

export default function ThemesPage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/THEMES</div>
        <p>
          Every theme is a directory under <code>~/Pictures/Wallpapers/&lt;theme&gt;</code> with 3
          wallpapers. SUPER+SHIFT+T picks the theme, then the wallpaper; the existing
          <code> wallpaper-select.sh</code> matugen path applies it. The default theme is{' '}
          <code>monokai</code>. Final artwork is pending; previews below are placeholders.
        </p>
      </section>
      <section className="grid">
        {THEMES.map((t) => (
          <div className="card" key={t.name}>
            <div className="theme-card-banner">
              {t.swatches.map((c) => (
                <span key={c} style={{ background: c }} />
              ))}
            </div>
            <h3>{t.name}</h3>
            <p>{t.description}</p>
            <p>
              {t.wallpapers.map((w) => (
                <span key={w} style={{ display: 'block' }}>
                  {w}
                </span>
              ))}
            </p>
            <Link className="btn small" href={`/desktop?theme=${t.name}`}>
              Open in desktop
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
