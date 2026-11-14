'use client';

import { useTheme, THEMES } from '../lib/theme-context';

export default function ThemeSwitcher() {
  const { theme, themeName, applyTheme } = useTheme();

  return (
    <div className="theme-switcher">
      <select
        value={themeName}
        onChange={(e) => applyTheme(e.target.value)}
        aria-label="theme switcher"
      >
        {THEMES.map((t) => (
          <option key={t.name} value={t.name}>
            {t.name}
          </option>
        ))}
      </select>
      {theme.swatches && (
        <span className="theme-preview" aria-hidden="true">
          {theme.swatches.slice(0, 2).map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </span>
      )}
    </div>
  );
}