import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizePage } from "./normalize";
import { PageQuery } from "./query";

const BLOCKS_LIMIT = 20;

export const getPageEntry = async (slug: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(PageQuery, {
        slug,
        blocksLimit: BLOCKS_LIMIT,
        preview,
    });

    cacheTag(cacheTags.contentType("page"), ...entryTagsIn(data));
    return normalizePage(data, preview);
};
