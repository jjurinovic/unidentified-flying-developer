import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeTimeline } from "./normalize";
import { TimelineQuery } from "./query";

const ENTRIES_LIMIT = 12;

export const getTimeline = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(TimelineQuery, { id, entriesLimit: ENTRIES_LIMIT, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeTimeline(data, preview);
};
