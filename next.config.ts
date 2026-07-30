import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Pins the workspace root to this project — a stray package-lock.json in
  // a parent folder (unrelated to this app) would otherwise make Turbopack
  // guess wrong and warn on every dev server start.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
