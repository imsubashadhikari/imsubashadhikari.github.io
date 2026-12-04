import type { NextConfig } from "next";

/**
 * Static export: the build is plain HTML/CSS/JS in /out, deployable to any
 * host (cPanel public_html, Netlify, Vercel, Cloudflare Pages). Photos are
 * pre-optimised by scripts/process-images.mjs, so no image server is needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  // `next dev` keeps its own folder, so running a production build never breaks a running dev server
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["framer-motion", "gsap"] },
};

export default nextConfig;
