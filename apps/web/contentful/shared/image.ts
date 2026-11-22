import type { FocalPoint, ImageData } from "@ufd/ui/primitives/image/Image";
import { graphql, readFragment, type FragmentOf } from "../graphql";

export const ImageFragment = graphql(`
    fragment Image on Asset {
        sys {
            id
        }
        url
        width
        height
        title
        description
    }
`);

export const FocalImageFragment = graphql(
    `
        fragment FocalImage on ImageWithFocalPoint {
            sys {
                id
            }
            image {
                ...Image
            }
            focalPoint
        }
    `,
    [ImageFragment],
);

export const normalizeImage = (
    data: FragmentOf<typeof ImageFragment> | null | undefined,
): ImageData | undefined => {
    const asset = readFragment(ImageFragment, data);

    if (!asset?.url || !asset.width || !asset.height) {
        return undefined;
    }

    return {
        src: asset.url.startsWith("//") ? `https:${asset.url}` : asset.url,
        width: asset.width,
        height: asset.height,
        alt: asset.description || asset.title || "",
    };
};

const toPercent = (value: number, size: number) =>
    Math.round(Math.min(Math.max(value / size, 0), 1) * 1000) / 10;

const normalizeFocalPoint = (value: unknown, image: ImageData): FocalPoint | undefined => {
    const point = (value as { focalPoint?: { x?: unknown; y?: unknown } } | null)?.focalPoint;

    if (typeof point?.x !== "number" || typeof point.y !== "number") {
        return undefined;
    }

    return { x: toPercent(point.x, image.width), y: toPercent(point.y, image.height) };
};

export const normalizeFocalImage = (
    data: FragmentOf<typeof FocalImageFragment> | null | undefined,
): ImageData | undefined => {
    const entry = readFragment(FocalImageFragment, data);
    const image = normalizeImage(entry?.image);

    if (!image) {
        return undefined;
    }

    const focalPoint = normalizeFocalPoint(entry?.focalPoint, image);
    return focalPoint ? { ...image, focalPoint } : image;
};
