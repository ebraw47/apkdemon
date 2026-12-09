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
      { source: "/category/games", destination: "/games", permanent: true },
      { source: "/category/casino", destination: "/games/casino", permanent: true },
      { source: "/apps", destination: "/games/casino", permanent: true },
      { source: "/apps/:path*", destination: "/games/casino", permanent: true },
      { source: "/category/apps", destination: "/games/casino", permanent: true },
      { source: "/category/apps/:path*", destination: "/games/casino", permanent: true },
      // Retired non-casino game genres → Casino only
      { source: "/games/action", destination: "/games/casino", permanent: true },
      { source: "/games/racing", destination: "/games/casino", permanent: true },
      { source: "/games/simulation", destination: "/games/casino", permanent: true },
      { source: "/games/casual", destination: "/games/casino", permanent: true },
      { source: "/games/sports", destination: "/games/casino", permanent: true },
      { source: "/games/strategy", destination: "/games/casino", permanent: true },
      { source: "/games/arcade", destination: "/games/casino", permanent: true },
      { source: "/games/role-playing", destination: "/games/casino", permanent: true },
      { source: "/games/trivia", destination: "/games/casino", permanent: true },
      { source: "/games/adventure", destination: "/games/casino", permanent: true },
      { source: "/games/card", destination: "/games/casino", permanent: true },
      { source: "/games/board", destination: "/games/casino", permanent: true },
      { source: "/games/shooting", destination: "/games/casino", permanent: true },
      { source: "/games/puzzle", destination: "/games/casino", permanent: true },
      { source: "/games/music", destination: "/games/casino", permanent: true },
      { source: "/category/music-games", destination: "/games/casino", permanent: true },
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
