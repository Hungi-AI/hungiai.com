import type { NextConfig } from "next";

/**
 * Static export only: `next build` writes plain files to out/, which GitHub Pages serves at https://hungiai.com.
 * No server features (no middleware, API routes, ISR or image optimisation).
 */
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // One 404 page for every unmatched URL (app/global-not-found.tsx): the root layout is under [lang].
  experimental: { globalNotFound: true },
};

export default config;
