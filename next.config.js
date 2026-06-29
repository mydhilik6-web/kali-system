/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true
  },
  experimental: {
    serverComponentsExternalPackages: ["pdf-parse"]
  },
  webpack(config) {
    config.cache = false;
    return config;
  }
};

module.exports = nextConfig;
