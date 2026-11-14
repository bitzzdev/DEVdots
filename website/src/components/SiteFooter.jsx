import Link from 'next/link';
import { ORG_NAME, SITE_NAME, REPO_URL } from '../lib/site';

export default function SiteFooter() {
  return (
    <footer className="site">
      <div>
        {ORG_NAME} / {SITE_NAME} · under development, releasing soon
      </div>
      <div className="footer-links">
        <Link href="/docs">Docs</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/license">License</Link>
        <a href={REPO_URL}>GitLab</a>
      </div>
    </footer>
  );
}
