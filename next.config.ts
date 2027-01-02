import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 430, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [160, 240, 320, 480, 640],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dvcptyfnemrwjmhrrjnj.supabase.co",
        pathname: "/storage/v1/object/sign/**",
      },
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
