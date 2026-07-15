import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root: sibling projects in the parent tree have their own
  // lockfiles, which otherwise makes Next infer the wrong root.
  turbopack: {
    root: __dirname,
  },
  // Images are served locally from public/. next/image optimization stays enabled
  // (unlike the pertiwi base which disabled it for static export). No remote hosts needed.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
