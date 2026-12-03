import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // L'app V2 a déménagé de /demo vers /app
      { source: "/demo", destination: "/app", permanent: true },
      { source: "/demo/:path*", destination: "/app/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
