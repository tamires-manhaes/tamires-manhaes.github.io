import type { NextConfig } from 'next';

const ASSISTANT_URL = process.env.NEXT_PUBLIC_ASSISTANT_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: 'github.com' },
      { hostname: 'avatars.githubusercontent.com' },
      { hostname: 'raw.githubusercontent.com' },
    ],
  },
  async headers() {
    // Assistant widget (portfolio-ai-assistant) — spec §4 Integração.
    // Report-Only: audita nos DevTools do site sem quebrar nada; promove p/
    // Content-Security-Policy (enforcing) depois do audit.
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (ASSISTANT_URL ? ` ${ASSISTANT_URL}` : ''),
      "connect-src 'self'" + (ASSISTANT_URL ? ` ${ASSISTANT_URL}` : ''),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
    ].join('; ');
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Content-Security-Policy-Report-Only', value: csp }],
      },
    ];
  },
  output: 'standalone',
};

export default nextConfig;
