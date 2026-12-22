const policies = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy':
    "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; frame-src 'self' https://challenges.cloudflare.com",
};
export default {
  poweredByHeader: false,
  ...(process.env.WORKERS_BUILD === '1' ? { output: 'standalone' } : {}),
  async headers() {
    return [
      {
        source: '/:path*',
        headers: Object.entries(policies).map(([key, value]) => ({
          key,
          value,
        })),
      },
    ];
  },
};
