import type { Metadata } from "next";
import { readFragment, type FragmentOf } from "../graphql";
import { normalizeImage } from "../shared/image";
import { SeoFragment } from "./query";

const SHARE_IMAGE_WIDTH = 1200;
const SHARE_IMAGE_HEIGHT = 630;

export const normalizeSeo = (
    data: FragmentOf<typeof SeoFragment> | null | undefined,
    fallback: { title?: string | null; description?: string | null } = {},
): Metadata => {
    const seo = readFragment(SeoFragment, data);
    const image = normalizeImage(seo?.image);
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
                    url: `${image.src}?w=${SHARE_IMAGE_WIDTH}&h=${SHARE_IMAGE_HEIGHT}&fit=fill`,
                    width: SHARE_IMAGE_WIDTH,
                    height: SHARE_IMAGE_HEIGHT,
                    alt: image.alt,
                },
            ],
        };
    }

    return metadata;
};
