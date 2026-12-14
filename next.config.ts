import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // ppr: false,
    
  },
   output: 'export',
  allowedDevOrigins: ['192.168.12.156'],
  // cacheComponents: true,
  // basePath: '/abihailp/abihail.com',
  // assetPrefix: '/abihailp/abihail.com/',
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
