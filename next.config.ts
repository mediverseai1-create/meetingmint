import type { NextConfig } from "next";

// Server mode only: Hostinger builds Next.js with standalone output and runs the server.
const nextConfig: NextConfig = {
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
