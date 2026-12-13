import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: process.env.NEXT_STATIC_EXPORT === 'true',
  },
  async headers() {
    const modeHeaders =
      process.env.BUILD_MODE !== 'production'
        ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
        : [];
    return [
      {
        source: '/(.*)',
        headers: [...securityHeaders, ...modeHeaders],
      },
    ];
  },
};

export default nextConfig;


