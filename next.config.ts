import type { NextConfig } from 'next';
import { redirects } from './lib/redirects';

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return redirects;
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default config;
