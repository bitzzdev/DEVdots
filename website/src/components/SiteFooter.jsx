'use client';

import { usePathname } from 'next/navigation';
import { ORG_NAME, SITE_NAME, REPO_URL, IS_PUBLIC } from '../lib/site';

// Hidden on /desktop: the simulation owns the full screen like a real session.
export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === '/desktop') return null;
  return (
    <footer className="site">
      <div>
        {ORG_NAME} / {SITE_NAME} · Arch Linux only ·{' '}
        {IS_PUBLIC ? 'public release' : 'private repo, noindex'} ·{' '}
        <a href={REPO_URL}>GitLab</a>
      </div>
    </footer>
  );
}
