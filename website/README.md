# DEVdots website

Next.js 16 site for DEVdots, tracked on the `devdotsweb` branch. See
`docs/website.md` for the full guide.

## Quick commands

```bash
npm install
npm run dev      # local dev server
npm run build    # runs ../tests/run-tests.sh, then next build
```

## Vercel

Root Directory: `website`. Framework: Next.js. The build command in
`vercel.json` runs the dotfiles test suite before `next build`. Private site:
noindex meta, `X-Robots-Tag` header and `robots.txt` disallow.

## Org name

`src/lib/site.js` exports `ORG_NAME` (default `DEV`, overridable with
`NEXT_PUBLIC_ORG_NAME`). Change it there when the project moves orgs.
