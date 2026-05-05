/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@remotion/bundler": false,
      "@remotion/renderer": false,
    };
    return config;
  },
};

export default nextConfig;
