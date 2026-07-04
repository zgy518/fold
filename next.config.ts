import type { NextConfig } from "next";

const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";

const nextConfig: NextConfig = {
  // GitHub Pages needs static export + /fold subdirectory
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/fold" : "",
  assetPrefix: isGitHubPages ? "/fold" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
