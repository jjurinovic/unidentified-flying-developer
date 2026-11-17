import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    images: {
        loader: "custom",
        loaderFile: "./contentful/shared/image-loader.ts",
    },
    transpilePackages: ["@ufd/ui"],
};

export default nextConfig;
