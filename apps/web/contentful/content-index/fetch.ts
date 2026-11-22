import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeContentIndex } from "./normalize";
import { ContentIndexQuery } from "./query";

const LIMIT = 1000;

export const getContentIndex = async () => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(ContentIndexQuery, { limit: LIMIT, preview });

    cacheTag(cacheTags.contentType("page"), cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeContentIndex(data);
};
