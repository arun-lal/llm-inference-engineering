import type { NextConfig } from "next";

// GitHub Pages serves the site under /llm-inference-engineering. Local builds (and the taste-skill
// checks, which serve out/ at the root) leave the base path empty.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: { root: __dirname },
};

export default nextConfig;
