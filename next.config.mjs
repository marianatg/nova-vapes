/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your existing ignore rules
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // ADD THIS BLOCK TO FIX THE IMAGES:
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;