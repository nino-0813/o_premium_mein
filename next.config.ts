import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 無料サンプルは終了し、お試しセット（有料）に置き換えた
  async redirects() {
    return [{ source: '/sample', destination: '/purchase?plan=trial', permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
