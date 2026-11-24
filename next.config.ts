import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Import content.yaml as text so `next dev` watches it and refreshes
      // the page when it changes (reading it with fs wasn't watched).
      "*.yaml": {
        type: "raw",
      },
    },
  },
};

export default nextConfig;
