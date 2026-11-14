import Link from 'next/link';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { listDocs, readDoc } from '../../../src/lib/docs';
import { IS_PUBLIC, REPO_URL } from '../../../src/lib/site';

// Docs are prerendered at build time from the GitLab repository API (or the
// local tree when GITLAB_PAT is not set). No dynamic server work at request
// time, and the PAT never reaches the browser.
export async function generateStaticParams() {
  const docs = await listDocs();
  return (docs || []).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await readDoc(slug);
  const firstHeading = content ? content.split('\n').find((l) => l.startsWith('# ')) : null;
  const title = firstHeading ? `${firstHeading.replace(/^#\s+/, '').trim()} · DEVdots` : 'Docs · DEVdots';
  return {
    title,
    robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function DocPage({ params }) {
  const { slug } = await params;
  const content = await readDoc(slug);
  if (content === null) {
    return (
      <div className="container">
        <section>
          <div className="section-title">/DOCS</div>
          <p>
            This page could not be loaded. The doc may have been renamed; check the{' '}
            <Link href="/docs">docs index</Link> or{' '}
            <a href={`${REPO_URL}/-/tree/devdotsweb/docs`}>GitLab</a>.
          </p>
        </section>
      </div>
    );
  }
  return (
    <div className="container">
      <section className="md">
        <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
      </section>
      <section>
        <p className="dim">
          Rendered from{' '}
          <a href={`${REPO_URL}/-/blob/devdotsweb/docs/${slug}.md`}>{slug}.md on GitLab</a> ·{' '}
          <Link href="/docs">all docs</Link>
        </p>
      </section>
    </div>
  );
}
