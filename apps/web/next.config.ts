import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
    transpilePackages: ["@ufd/ui"],
    sassOptions: {
        loadPaths: [path.join(import.meta.dirname, "styles")],
    },
};

export default nextConfig;
