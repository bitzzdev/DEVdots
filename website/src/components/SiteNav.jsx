'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ORG_NAME, SITE_NAME, REPO_URL } from '../lib/site';
import ThemeSwitcher from './ThemeSwitcher';

const LINKS = [
  { href: '/themes', label: 'Themes' },
  { href: '/docs', label: 'Docs' },
  { href: '/keybinds', label: 'Keybinds' },
  { href: '/install', label: 'Install' },
  { href: '/terms', label: 'Terms' },
  { href: '/license', label: 'License' },
];

// Tiny corner arrow for external links, matching the site's 1px stroke look.
function ExternalMark() {
  return (
    <svg width="6" height="6" viewBox="0 0 6 6" fill="none" aria-hidden="true">
      <path d="M0 0.5H5.5V6M5.5 0.5L0.25 5.75" stroke="currentColor" />
    </svg>
  );
}

function NavLink({ href, label, external, active, onNavigate }) {
  const content = (
    <>
      {!external && (
        <span className="nav-index" aria-hidden="true">
          [{String(LINKS.findIndex((l) => l.href === href) + 1).padStart(2, '0')}]
        </span>
      )}
      <span className="nav-label">{label}</span>
      {external && <ExternalMark />}
    </>
  );
  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="nav-link"
      onClick={onNavigate}
    >
      {content}
    </a>
  ) : (
    <Link
      href={href}
      className={'nav-link' + (active ? ' active' : '')}
      aria-current={active ? 'page' : undefined}
      onClick={onNavigate}
    >
      {content}
    </Link>
  );
}

// Layout frame like opencode.ai: a fixed numbered sidebar on wide screens,
// a top bar with a full-width menu sheet on narrow ones. One component owns
// both so the mobile sheet and the sidebar can never drift apart.
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the sheet whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navigate = () => setOpen(false);

  return (
    <>
      {/* Mobile top bar */}
      <header className="topbar">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          {ORG_NAME} <span className="brand-mark">{SITE_NAME}</span>
        </Link>
        <div className="topbar-tools">
          <ThemeSwitcher />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-line" />
            <span className="menu-line" />
          </button>
        </div>
      </header>

      {/* Mobile menu sheet */}
      <div className={'sheet' + (open ? ' open' : '')} id="site-menu">
        <div className="sheet-backdrop" onClick={() => setOpen(false)} />
        <nav className="sheet-panel" aria-label="site">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <NavLink
                  {...link}
                  active={pathname === link.href}
                  onNavigate={navigate}
                />
              </li>
            ))}
            <li>
              <NavLink
                href={REPO_URL}
                label="GitLab"
                external
                onNavigate={navigate}
              />
            </li>
          </ul>
        </nav>
      </div>

      {/* Desktop sidebar */}
      <aside className="sidebar" aria-label="site">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          {ORG_NAME} <span className="brand-mark">{SITE_NAME}</span>
        </Link>
        <nav className="side-nav">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <NavLink {...link} active={pathname === link.href} />
              </li>
            ))}
            <li>
              <NavLink href={REPO_URL} label="GitLab" external />
            </li>
          </ul>
        </nav>
        <div className="sidebar-foot">
          <ThemeSwitcher />
        </div>
      </aside>
    </>
  );
}
