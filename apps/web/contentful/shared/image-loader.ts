import type { ImageLoaderProps } from "next/image";

export const CONTENTFUL_IMAGES_HOST = "images.ctfassets.net";

const contentfulImageLoader = ({ src, width, quality }: ImageLoaderProps) => {
    const url = new URL(src, "https://localhost");

    if (url.hostname !== CONTENTFUL_IMAGES_HOST) {
        return src;
    }

    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("fm", "webp");
    return url.toString();
};

export default contentfulImageLoader;
