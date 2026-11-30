const path = require('path')
 
module.exports = {
  experimental: {
    cpus: 2,
  },
  allowedDevOrigins: ['192.168.31.86', 'localhost'],
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'media.dev.to',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'media2.dev.to',
        pathname: '**',
      },
    ],
  },
  async redirects() {
    return [
      // Legacy Service Route Canonical 301 Redirects
      {
        source: '/services/crm-development',
        destination: '/erp-software-developer-coimbatore',
        permanent: true,
      },
      {
        source: '/services/backend-development',
        destination: '/nodejs-developer',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/web-developer-coimbatore',
        permanent: true,
      },
      {
        source: '/services/api-development',
        destination: '/nodejs-developer',
        permanent: true,
      },
      {
        source: '/services/business-automation',
        destination: '/erp-software-developer-coimbatore',
        permanent: true,
      },
      {
        source: '/services/custom-software-development',
        destination: '/custom-software-development-coimbatore',
        permanent: true,
      },
      {
        source: '/services/erp-development',
        destination: '/erp-software-developer-coimbatore',
        permanent: true,
      },
      {
        source: '/services/mobile-app-development',
        destination: '/flutter-app-development-coimbatore',
        permanent: true,
      },
      {
        source: '/services/mvp-development',
        destination: '/freelance-flutter-developer',
        permanent: true,
      },
      {
        source: '/services/admin-dashboard-development',
        destination: '/services/react-development',
        permanent: true,
      },
      // Regional & Keyword Redirects
      {
        source: '/mobile-app-development-in-karur',
        destination: '/app-developer-karur',
        permanent: true,
      },
      {
        source: '/software-development-in-karur',
        destination: '/app-developer-karur',
        permanent: true,
      },
      {
        source: '/mobile-app-developer-karur',
        destination: '/app-developer-karur',
        permanent: true,
      },
      {
        source: '/flutter-developer-karur',
        destination: '/app-developer-karur',
        permanent: true,
      },
      {
        source: '/flutter-app-development-cost-in-coimbatore',
        destination: '/flutter-app-development-coimbatore',
        permanent: true,
      },
      {
        source: '/app-development-cost-in-coimbatore',
        destination: '/flutter-app-development-coimbatore',
        permanent: true,
      },
      {
        source: '/mobile-app-development-cost-in-karur',
        destination: '/app-developer-karur',
        permanent: true,
      },
      // SEO Consolidation 301 Redirects (Eliminate Keyword Cannibalization)
      {
        source: '/hire-flutter-developer',
        destination: '/freelance-flutter-developer',
        permanent: true,
      },
      {
        source: '/flutter-developer-india',
        destination: '/freelance-flutter-developer',
        permanent: true,
      },
      {
        source: '/hire-flutter-developer-coimbatore',
        destination: '/flutter-app-development-coimbatore',
        permanent: true,
      },
      {
        source: '/flutter-developer-coimbatore',
        destination: '/flutter-app-development-coimbatore',
        permanent: true,
      },
      {
        source: '/services/nodejs-development',
        destination: '/nodejs-developer',
        permanent: true,
      },
      {
        source: '/services/full-stack-development',
        destination: '/full-stack-developer',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net; img-src 'self' data: blob: https:; connect-src 'self' https://cloudflareinsights.com https://www.google-analytics.com https://api.emailjs.com https://formsubmit.co https://api.web3forms.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self';",
          },
        ],
      },
      {
        source: '/:path*(sitemap.*\\.xml)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, follow',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
}