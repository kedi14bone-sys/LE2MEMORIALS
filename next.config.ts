import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {

  // Silence turbopack root detection warning
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Allow unoptimized local images (parentheses in filenames are safe)
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },

  // Enable experimental features
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  // Redirect /home permanently to / (301)
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },

};

export default nextConfig;

