import type { NextConfig } from "next";

// Static export for GitHub Pages. Pages are emitted as folder/index.html
// (trailingSlash), so /accessibility/index.html keeps working. Old .html
// addresses get redirect files in public/.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
