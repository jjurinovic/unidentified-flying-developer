import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
    cacheComponents: true,
    cacheLife: isDevelopment ? { max: { stale: 30, revalidate: 1, expire: 300 } } : undefined,
    partialPrefetching: true,
    images: {
        loader: "custom",
        loaderFile: "./contentful/shared/image-loader.ts",
    },
    transpilePackages: ["@ufd/ui"],
    rewrites: async () => [
        { source: "/index.md", destination: "/md" },
        { source: "/blog/:slug([^/]+)\\.md", destination: "/md/blog/:slug" },
        { source: "/:slug([^/]+)\\.md", destination: "/md/:slug" },
    ],
};

export default nextConfig;
