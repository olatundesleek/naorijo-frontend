import type { NextConfig } from "next";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1";
const backendApi = new URL(apiBaseUrl, process.env.BACKEND_API_ORIGIN || "http://localhost:4000");
const backendApiOrigin = process.env.BACKEND_API_ORIGIN || backendApi.origin;
const backendApiPath = backendApi.pathname.replace(/\/+$/, "") || "/api/v1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      beforeFiles: [{
        source: `${backendApiPath}/:path*`,
        destination: `${backendApiOrigin}${backendApiPath}/:path*`,
      }],
    };
  },
};

export default nextConfig;
