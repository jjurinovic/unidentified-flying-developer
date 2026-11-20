import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeTimeline } from "./normalize";
import { TimelineQuery } from "./query";

export const getTimeline = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(TimelineQuery, { id, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeTimeline(data);
};
