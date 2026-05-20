import type { NextConfig } from "next";

// Trong Docker: FE gọi BE qua tên service "backend"
// Khi dev local: gọi qua 127.0.0.1
const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
