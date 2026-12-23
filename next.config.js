/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      // Match the campaign host before Next resolves the existing homepage.
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'host', value: 'healthcare\\.(?:deployed\\.md|localhost)' }],
          destination: '/healthcare/consultation',
        },
      ],
    }
  },
}

module.exports = nextConfig
