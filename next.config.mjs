/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '**',
      },
    ],
  },
  format: ['image/png', 'images/webp', 'image/jpeg'],
  reactStrictMode: true,
};

export default nextConfig;
