import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the multi-stage Docker build: produces .next/standalone
  // with a self-contained Node.js server (no node_modules needed at runtime).
  output: "standalone",
};

export default nextConfig;
