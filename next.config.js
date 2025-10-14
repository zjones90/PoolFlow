/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true
  },
  async redirects() {
    return [
      {
        source: "/%28dashboard%29",
        destination: "/projects",
        permanent: false
      },
      {
        source: "/%28dashboard%29/:path*",
        destination: "/:path*",
        permanent: false
      }
    ];
  }
};

module.exports = nextConfig;
