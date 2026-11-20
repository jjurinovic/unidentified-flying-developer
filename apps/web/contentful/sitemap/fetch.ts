import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeSitemap } from "./normalize";
import { SitemapQuery } from "./query";

const LIMIT = 1000;

export const getSitemapEntries = async () => {
    "use cache";
    cacheLife("max");

    const data = await queryContentful(SitemapQuery, { limit: LIMIT, preview: await isPreview() });

    cacheTag(cacheTags.contentType("page"), cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeSitemap(data);
};
