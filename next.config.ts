import type { NextConfig } from "next";
import { CV_FILE_PATH, LEGACY_CV_FILE_PATH } from "./src/lib/download-cv";

const ONE_MONTH_IN_SECONDS = 60 * 60 * 24 * 30;

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    minimumCacheTTL: ONE_MONTH_IN_SECONDS,
  },
  async redirects() {
    return [{ source: LEGACY_CV_FILE_PATH, destination: CV_FILE_PATH, permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
