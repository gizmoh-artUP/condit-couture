/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'images.unsplash.com'},
      {protocol: 'https', hostname: 'res.cloudinary.com'},
      {protocol: 'https', hostname: 'www.borkenerzeitung.de'},
      {protocol: 'https', hostname: '*.borkenerzeitung.de'},
      {protocol: 'https', hostname: '**'}
    ]
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/de',
        permanent: false
      }
    ]
  }
}
module.exports = nextConfig
