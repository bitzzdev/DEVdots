import fs from 'node:fs';
import path from 'node:path';
import { DOCS_BASE_URL, IS_PUBLIC, REPO_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Docs · DEVdots',
  description:
    'DEVdots documentation, kept in the repository. This page links to the doc files on GitLab instead of copying them.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

// Documentation lives in the repo at docs/*.md and is edited there only.
// This page reads the directory at build time for the list and titles, then
// links every entry to the file on GitLab. Doc content is never copied into
// the site, so updating a doc never requires touching this page.
function readDocs() {
  const docsDir = path.join(process.cwd(), '..', 'docs');
  try {
    return fs
      .readdirSync(docsDir)
      .filter((f) => f.endsWith('.md'))
      .sort()
      .map((file) => {
        const raw = fs.readFileSync(path.join(docsDir, file), 'utf8');
        const heading = raw.split('\n').find((l) => l.startsWith('# '));
        const title = heading ? heading.replace(/^#\s+/, '').trim() : file;
        return { file, title, url: `${DOCS_BASE_URL}/${file}` };
      });
  } catch {
    return null;
  }
}

export default function DocsPage() {
  const docs = readDocs();
  return (
    <div className="container">
      <section>
        <div className="section-title">/DOCS</div>
        <p>
          Documentation lives in the repository itself, under <code>docs/</code> on the{' '}
          <code>dev</code> branch. Every page below opens the actual file on GitLab, so there is
          exactly one source of truth: edit the doc in the repo and this list follows
          automatically.
        </p>
        <p>
          <a href={`${REPO_URL}/-/tree/devdotsweb/docs`}>Browse all docs on GitLab</a>
        </p>
      </section>
      <section>
        <div className="section-title">/ALL_PAGES</div>
        {docs === null ? (
          <p>
            The docs directory could not be read while building this page. All files are still
            available on{' '}
            <a href={`${REPO_URL}/-/tree/devdotsweb/docs`}>GitLab</a>.
          </p>
        ) : (
          <ul className="docs-list">
            {docs.map((d) => (
              <li key={d.file}>
                <a href={d.url}>{d.title}</a>
                <span className="hint">{d.file}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
