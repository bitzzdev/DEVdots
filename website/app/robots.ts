import type { MetadataRoute } from 'next';
import { IS_PUBLIC } from '../src/lib/site';

// robots.ts replaces the static robots.txt so the public flip is env-driven:
// private (default) blocks all crawlers, public allows everything.
export default function robots(): MetadataRoute.Robots {
  if (IS_PUBLIC) {
    return {
      rules: [{ userAgent: '*', allow: '/' }],
      sitemap: undefined,
    };
  }
  return {
    rules: [{ userAgent: '*', disallow: '/' }],
  };
}
