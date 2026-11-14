import fs from 'node:fs';
import path from 'node:path';

// Docs are fetched from the GitLab repository API at build time. The GitLab
// PAT comes from GITLAB_PAT (server-only env var, set in Vercel or .env.local)
// and is never sent to the browser. Without a token the repo file tree is
// used directly, which covers local development and token-less builds.
const GITLAB_API = 'https://gitlab.com/api/v4';
const PROJECT = encodeURIComponent(process.env.GITLAB_PROJECT || 'bitzzdev/devdots');
const REF = process.env.DOCS_REF || 'devdotsweb';

function gitlabHeaders() {
  const headers = {};
  if (process.env.GITLAB_PAT) headers['PRIVATE-TOKEN'] = process.env.GITLAB_PAT;
  return headers;
}

async function gitlabListDocs() {
  const url = `${GITLAB_API}/projects/${PROJECT}/repository/tree?path=docs&ref=${REF}&per_page=100`;
  const res = await fetch(url, { headers: gitlabHeaders() });
  if (!res.ok) return null;
  const tree = await res.json();
  if (!Array.isArray(tree)) return null;
  return tree
    .filter((f) => f.type === 'blob' && f.name.endsWith('.md'))
    .map((f) => f.name.replace(/\.md$/, ''))
    .sort();
}

async function gitlabReadDoc(slug) {
  const file = encodeURIComponent(`docs/${slug}.md`);
  const url = `${GITLAB_API}/projects/${PROJECT}/repository/files/${file}/raw?ref=${REF}`;
  const res = await fetch(url, { headers: gitlabHeaders() });
  if (!res.ok) return null;
  return res.text();
}

function fsListDocs() {
  try {
    return fs
      .readdirSync(path.join(process.cwd(), '..', 'docs'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.replace(/\.md$/, ''))
      .sort();
  } catch {
    return null;
  }
}

function fsReadDoc(slug) {
  try {
    return fs.readFileSync(path.join(process.cwd(), '..', 'docs', `${slug}.md`), 'utf8');
  } catch {
    return null;
  }
}

// Slugs are file names without the .md extension. Validate strictly: only
// lowercase letters, digits and dashes, so a slug can never escape docs/.
export function validSlug(slug) {
  return typeof slug === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(slug);
}

export async function listDocs() {
  const fromGitlab = await gitlabListDocs();
  if (fromGitlab) return fromGitlab;
  return fsListDocs();
}

export async function readDoc(slug) {
  if (!validSlug(slug)) return null;
  const fromGitlab = await gitlabReadDoc(slug);
  if (fromGitlab !== null) return fromGitlab;
  return fsReadDoc(slug);
}
