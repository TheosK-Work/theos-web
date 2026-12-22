import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/theos-web",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
    rules: {
      ".css": { loaders: ["@tailwindcss/turbopack"], as: ".css" },
    },
  },
};

export default nextConfig;
