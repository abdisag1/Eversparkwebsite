import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  images: { formats: ['image/webp'], localPatterns: [{ pathname: '/images/**' }, { pathname: '/media/**' }, { pathname: '/brand/**' }] },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
  // Addresses used by the previous site, so existing links and search results keep working.
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true })
    return [
      r('/products/test-101/clara_plus', '/products/clara-plus'),
      r('/products/test-101/aquaresearch_h2go', '/products/h2go-purifier'),
      r('/products/h2go-global', '/products/h2go-purifier'),
      r('/products/k-series', '/products/harbor-k-series'),
      r('/products/Electro_01/wata_maxi', '/products/maxi-wata'),
      r('/products/test-101', '/products'),
      r('/products/Electro_01', '/products'),
      r('/projects/Clara_plus_installation_yabdo_gojela', '/projects/yabdo-gojela'),
      r('/solutions/17754b58-432f-4480-8f80-5e0134375a17', '/energy'),
      r('/solutions/:path*', '/services'),
      r('/blogs', '/blog'),
      r('/blogs/:path*', '/blog'),
      r('/news/:path*', '/blog/:path*'),
      r('/login', '/admin/login'),
    ]
  },
}
export default config
