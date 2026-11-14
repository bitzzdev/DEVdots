'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ORG_NAME, SITE_NAME } from '../lib/site';
import ThemeSwitcher from './ThemeSwitcher';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/desktop', label: 'desktop' },
  { href: '/themes', label: 'themes' },
  { href: '/keybinds', label: 'keybinds' },
  { href: '/install', label: 'install' },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function WaybarNav() {
  const pathname = usePathname();
  const clock = useClock();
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
        <span className="clock">{clock}</span>
        <span className="mod">net</span>
        <span className="mod">vol 60%</span>
        <span className="mod">bat 84%</span>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
