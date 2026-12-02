import type { NextConfig } from "next";
import { legacyBlogSlugs } from "./src/lib/blog-slugs";
import withBundleAnalyzer from "@next/bundle-analyzer";

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // Disable TypeScript errors during build
  typescript: {
    ignoreBuildErrors: true,
  },

  experimental: {
    optimizeCss: true,
    // PPR (Partial Prerendering) keeps above-fold static, streamed below-fold
  },

  images: {
    qualities: [50, 60, 75],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000, // 30 days
    deviceSizes: [390, 640, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "files.chartersunion.link",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.chartersunion.link",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.chartersunion.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.chartersunion.link",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        port: "",
        pathname: "/**",
      },
    ],
  },

  compress: true,
  poweredByHeader: false,

  reactStrictMode: true,

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        has: [
          {
            type: "host",
            value: "charters-business.vercel.app",
          },
        ],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Only fonts/icons get immutable long cache (they truly never change)
        source: "/:all*(woff2|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Match the image optimizer minimum cache TTL.
        // The extension rule below excludes _next: optimizer URLs carry the
        // source extension in the query string and would otherwise match it.
        source: "/_next/image",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        // Unhashed public images
        source: "/((?!_next/).*\\.(?:svg|jpg|jpeg|png|webp|avif))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Hashed build assets
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      ...["/dashboard/:path*", "/login", "/signup"].map((source) => ({
        source,
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
          { key: "Pragma", value: "no-cache" },
          { key: "Expires", value: "0" },
        ],
      })),
    ];
  },

  async redirects() {
    return [
      {
        source: "/digital-growth-&-marketing",
        destination: "/digital-growth-and-marketing",
        statusCode: 301,
      },
      {
        source: "/digital-growth-%26-marketing",
        destination: "/digital-growth-and-marketing",
        statusCode: 301,
      },
      {
        source: "/technology-&-business-management",
        destination: "/technology-and-business-management",
        statusCode: 301,
      },
      {
        source: "/technology-%26-business-management",
        destination: "/technology-and-business-management",
        statusCode: 301,
      },
      ...Array.from(legacyBlogSlugs, ([id, slug]) => ({
        source: `/blogs/${id}`,
        destination: `/blogs/${slug}`,
        statusCode: 301,
      })),
      {
        source: "/apply",
        destination: "/signup",
        permanent: true,
      },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
