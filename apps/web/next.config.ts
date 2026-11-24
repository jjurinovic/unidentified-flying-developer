import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const ACCEPTS_MARKDOWN = { type: "header", key: "accept", value: ".*text/markdown.*" } as const;

const nextConfig: NextConfig = {
    cacheComponents: true,
    cacheLife: isDevelopment ? { max: { stale: 30, revalidate: 1, expire: 300 } } : undefined,
    partialPrefetching: true,
    images: {
        loader: "custom",
        loaderFile: "./contentful/shared/image-loader.ts",
    },
    transpilePackages: ["@ufd/ui"],
    headers: async () => [
        {
            source: "/:path*",
            headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                {
                    key: "Content-Security-Policy",
                    value: "frame-ancestors 'self' https://app.contentful.com",
                },
            ],
        },
    ],
    rewrites: async () => ({
        beforeFiles: [
            { source: "/", has: [ACCEPTS_MARKDOWN], destination: "/md" },
            {
                source: "/blog/:slug([a-z0-9-]+)",
                has: [ACCEPTS_MARKDOWN],
                destination: "/md/blog/:slug",
            },
            {
                source: "/missions/:slug([a-z0-9-]+)",
                has: [ACCEPTS_MARKDOWN],
                destination: "/md/missions/:slug",
            },
            {
                source: "/:slug((?!md$)[a-z0-9-]+)",
                has: [ACCEPTS_MARKDOWN],
                destination: "/md/:slug",
            },
        ],
        afterFiles: [
            { source: "/index.md", destination: "/md" },
            { source: "/blog/:slug([^/]+)\\.md", destination: "/md/blog/:slug" },
            { source: "/missions/:slug([^/]+)\\.md", destination: "/md/missions/:slug" },
            { source: "/:slug([^/]+)\\.md", destination: "/md/:slug" },
        ],
        fallback: [],
    }),
};

export default nextConfig;
