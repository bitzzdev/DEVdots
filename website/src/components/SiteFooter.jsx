import { ORG_NAME, SITE_NAME, REPO_URL } from '../lib/site';

export default function SiteFooter() {
  return (
    <footer className="site">
      <div>
        {ORG_NAME} / {SITE_NAME} · Arch Linux only · private repo, noindex ·{' '}
        <a href={REPO_URL}>GitLab</a>
      </div>
    </footer>
  );
}
