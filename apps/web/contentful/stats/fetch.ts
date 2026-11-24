import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeStats } from "./normalize";
import { StatsQuery } from "./query";

const ITEMS_LIMIT = 4;

export const getStats = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(StatsQuery, { id, itemsLimit: ITEMS_LIMIT, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeStats(data, preview);
};
