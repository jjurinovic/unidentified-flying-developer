import type { ImageData } from "@ufd/ui/image/Image";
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

export const normalizeImage = (
    data: FragmentOf<typeof ImageFragment> | null | undefined,
): ImageData | undefined => {
    const asset = readFragment(ImageFragment, data);
    if (!asset?.url || !asset.width || !asset.height) {
        return undefined;
    }

    return {
        src: asset.url,
        width: asset.width,
        height: asset.height,
        alt: asset.description || asset.title || "",
    };
};
