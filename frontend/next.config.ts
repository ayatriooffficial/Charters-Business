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
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self';",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://www.google.com https://www.gstatic.com https://cdn.jsdelivr.net;",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;",
              "img-src 'self' data: blob: https://res.cloudinary.com https://images.unsplash.com https://i.pravatar.cc https://flagcdn.com https://randomuser.me https://files.chartersunion.link https://images.chartersunion.link https://cdn.chartersunion.org https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://www.facebook.com;",
              "font-src 'self' data: https://fonts.gstatic.com;",
              "connect-src 'self' https://chartersbusiness-admin.onrender.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com;",
              "frame-src 'self' https://www.google.com https://www.googletagmanager.com https://*.firebaseapp.com;",
              "frame-ancestors 'self';",
              "media-src 'self' blob: https://res.cloudinary.com;",
              "worker-src 'self' blob:;",
              "object-src 'none';",
              "base-uri 'self';",
              "form-action 'self';",
            ].join(" "),
          },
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
        // Only send immutable long cache in production — in dev, Turbopack
        // reuses chunk filenames and immutable caching serves stale code.
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              process.env.NODE_ENV === "production"
                ? "public, max-age=31536000, immutable"
                : "no-store, must-revalidate",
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
