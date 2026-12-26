import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files, so the whole site is exported to `out/`.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // "/the-creative-team-web" on github.io, empty on a custom domain or locally.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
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
