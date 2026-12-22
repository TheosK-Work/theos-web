import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/theos-web",
  assetPrefix: "/theos-web/",
  images: { unoptimized: true },
};

export default nextConfig;
