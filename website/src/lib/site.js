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
