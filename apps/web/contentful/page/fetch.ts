import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizePage, normalizePageSlugs } from "./normalize";
import { PageQuery, PageSlugsQuery } from "./query";

const BLOCKS_LIMIT = 20;
const SLUGS_LIMIT = 1000;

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
    return normalizePage(data);
};

export const getPageSlugs = async () => {
    "use cache";
    cacheLife("max");
    cacheTag(cacheTags.contentType("page"));

    const preview = await isPreview();
    const data = await queryContentful(PageSlugsQuery, {
        limit: SLUGS_LIMIT,
        preview,
    });

    return normalizePageSlugs(data);
};
