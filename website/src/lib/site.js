// Site-wide constants. ORG_NAME is a variable on purpose: when the project
// moves under the DEVokay org (or any other org), change it here or set
// NEXT_PUBLIC_ORG_NAME in Vercel and every page picks it up.
export const ORG_NAME = process.env.NEXT_PUBLIC_ORG_NAME || 'DEV';
export const SITE_NAME = 'DEVdots';
export const SITE_TAGLINE = 'One repo for your whole Arch setup.';
export const REPO_URL = 'https://gitlab.com/bitzzdev/devdots';
export const REPO_PATH = 'bitzzdev/devdots';
export const SUPPORTED_DISTRO = 'Arch Linux and Arch-based distros';
// Set NEXT_PUBLIC_PUBLIC_MODE=true in Vercel (plus a domain) when the project
// goes public: indexing headers, robots.txt and metadata all flip in one place.
export const IS_PUBLIC = process.env.NEXT_PUBLIC_PUBLIC_MODE === 'true';
// Documentation stays in the repo (docs/*.md). The website never copies doc
// content; /docs links to the files on GitLab so there is one source of truth.
// Links target the site's own branch (devdotsweb): the page list is generated
// from this tree, so every listed file exists at its link. dev is merged into
// devdotsweb by scripts/sync-devdotsweb.sh, keeping docs current.
export const DOCS_BRANCH = 'devdotsweb';
export const DOCS_BASE_URL = `${REPO_URL}/-/blob/${DOCS_BRANCH}/docs`;
