import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow HMR when opening the site via 127.0.0.1 instead of localhost
  allowedDevOrigins: ["127.0.0.1"],
  // Hide "X-Powered-By: Next.js"
  poweredByHeader: false,
  // Serve static WebP/PNG directly. Vercel Image Optimization is returning
  // 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED, which breaks cards/logos
  // in browsers that hit /_next/image (especially WebP paths).
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/category/apps", destination: "/apps", permanent: true },
      { source: "/category/games", destination: "/games", permanent: true },
      { source: "/apps/casino", destination: "/games/casino", permanent: true },
      { source: "/category/casino", destination: "/games/casino", permanent: true },
      { source: "/games/music", destination: "/apps/music", permanent: true },
      { source: "/category/music-games", destination: "/apps/music", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "Content-Disposition",
            value: "attachment",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "off" },
        ],
      },
    ];
  },
};

export default nextConfig;
