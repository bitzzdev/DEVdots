'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ORG_NAME, SITE_NAME } from '../lib/site';
import ThemeSwitcher from './ThemeSwitcher';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/themes', label: 'themes' },
  { href: '/docs', label: 'docs' },
  { href: '/keybinds', label: 'keybinds' },
  { href: '/install', label: 'install' },
];

// Waybar-style site navbar.
export default function WaybarNav() {
  const pathname = usePathname();
  return (
    <nav className="waybar" aria-label="site">
      <div className="modules">
        <span className="mod brand">{ORG_NAME} / {SITE_NAME}</span>
        <span className="mod">=^.^=</span>
      </div>
      <div className="modules">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={'mod' + (pathname === link.href ? ' active' : '')}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="modules">
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
