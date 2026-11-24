import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeMission } from "./normalize";
import { MissionQuery } from "./query";

export const getMission = async (slug: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(MissionQuery, { slug, preview });

    cacheTag(cacheTags.contentType("mission"), ...entryTagsIn(data));
    return normalizeMission(data, preview);
};
