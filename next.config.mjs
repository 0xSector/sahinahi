// @purpose Next.js config: keep the database drivers out of the server bundle, and serve
// the locally stored posters and photos (public/media) through the image optimizer.
/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@electric-sql/pglite', 'pg'],
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    deviceSizes: [390, 640, 828, 1080, 1280, 1920],
    imageSizes: [64, 96, 128, 160, 200, 256, 320, 384],
  },
};
export default nextConfig;
