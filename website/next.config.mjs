// DEVdots website config. Indexing is controlled by NEXT_PUBLIC_PUBLIC_MODE:
// unset/false keeps every response noindex, nofollow (repo is private); true
// drops the noindex header for the public release. Referrer-Policy stays on.
import { IS_PUBLIC } from './src/lib/site.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    const headers = [{ key: 'Referrer-Policy', value: 'no-referrer' }];
    if (!IS_PUBLIC) {
      headers.unshift({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    }
    return [
      {
        source: '/(.*)',
        headers,
      },
    ];
  },
};

export default nextConfig;
