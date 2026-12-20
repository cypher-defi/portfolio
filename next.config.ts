const nextConfig = {
  trailingSlash: true,
  // Inlined into server and client bundles, so the footer year is fixed at build time
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  compiler: {
    // Target modern browsers only - drops legacy polyfills
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Optimize for modern browsers
  experimental: {
    // Use modern JS features without transpiling
    browsersListForSwc: true,
  },
}
module.exports = nextConfig
