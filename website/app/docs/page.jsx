import Link from 'next/link';
import { listDocs } from '../../src/lib/docs';
import { IS_PUBLIC, REPO_URL } from '../../src/lib/site';

export const metadata = {
  title: 'Docs · DEVdots',
  description:
    'DEVdots documentation, rendered on the site from the docs files in the GitLab repository.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

// The index is generated from the repo docs/ directory (fetched from GitLab
// through the repository API at build time, local tree as fallback). Doc
// content lives only in the repo; this page lists it and each entry opens
// the rendered page at /docs/<file>.
export default async function DocsPage() {
  const docs = await listDocs();
  return (
    <div className="container">
      <section>
        <div className="section-title">/DOCS</div>
        <p>
          Documentation lives in the repository itself, under <code>docs/</code>. The pages
          below are rendered here straight from those files: edit the doc in the repo, and the
          site shows the change on the next build. Every page also links to its source file on
          GitLab.
        </p>
        <p>
          <a href={`${REPO_URL}/-/tree/devdotsweb/docs`}>Browse the docs folder on GitLab</a>
        </p>
      </section>
      <section>
        <div className="section-title">/ALL_PAGES</div>
        {docs === null ? (
          <p>
            The docs list could not be loaded while building this page. All files are still
            available on <a href={`${REPO_URL}/-/tree/devdotsweb/docs`}>GitLab</a>.
          </p>
        ) : (
          <ul className="docs-list">
            {docs.map((slug) => (
              <li key={slug}>
                <Link href={`/docs/${slug}`}>{slug.replace(/-/g, ' ')}</Link>
                <a
                  className="hint"
                  href={`${REPO_URL}/-/blob/devdotsweb/docs/${slug}.md`}
                >
                  {slug}.md
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
