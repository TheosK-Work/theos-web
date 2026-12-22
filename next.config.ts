import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/theos-web",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
