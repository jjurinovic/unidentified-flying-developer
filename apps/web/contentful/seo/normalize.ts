import type { Metadata } from "next";
import { readFragment, type FragmentOf } from "../graphql";
import type { FocalPoint, ImageData } from "@ufd/ui/primitives/image/Image";
import { normalizeFocalImage } from "../shared/image";
import { SeoFragment } from "./query";

const SHARE_IMAGE_WIDTH = 1200;
const SHARE_IMAGE_HEIGHT = 630;

const focusArea = (focalPoint: FocalPoint | undefined): string => {
    if (!focalPoint) {
        return "center";
    }

    const row = focalPoint.y < 100 / 3 ? "top" : focalPoint.y > 200 / 3 ? "bottom" : "";
    const column = focalPoint.x < 100 / 3 ? "left" : focalPoint.x > 200 / 3 ? "right" : "";
    return [row, column].filter(Boolean).join("_") || "center";
};

const shareImageUrl = (src: string, focalPoint: FocalPoint | undefined): string => {
    const params = new URLSearchParams({
        w: String(SHARE_IMAGE_WIDTH),
        h: String(SHARE_IMAGE_HEIGHT),
        fit: "fill",
        f: focusArea(focalPoint),
    });
    return `${src}?${params}`;
};

export const normalizeSeo = (
    data: FragmentOf<typeof SeoFragment> | null | undefined,
    fallback: { title?: string | null; description?: string | null; image?: ImageData } = {},
): Metadata => {
    const seo = readFragment(SeoFragment, data);
    const image = normalizeFocalImage(seo?.shareImage) ?? fallback.image;
    const title = seo?.title || fallback.title;
    const description = seo?.description || fallback.description;
    const metadata: Metadata = {};

    if (title) {
        metadata.title = title;
    }

    if (description) {
        metadata.description = description;
    }

    if (seo?.noIndex) {
        metadata.robots = { index: false, follow: false };
    }

    if (image) {
        metadata.openGraph = {
            images: [
                {
                    url: shareImageUrl(image.src, image.focalPoint),
                    width: SHARE_IMAGE_WIDTH,
                    height: SHARE_IMAGE_HEIGHT,
                    alt: image.alt,
                },
            ],
        };
    }

    return metadata;
};
