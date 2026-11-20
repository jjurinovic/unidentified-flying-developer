import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeLlms } from "./normalize";
import { LlmsQuery } from "./query";

const LIMIT = 1000;

export const getLlmsIndex = async () => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(LlmsQuery, { limit: LIMIT, preview });

    cacheTag(cacheTags.contentType("page"), cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeLlms(data);
};
