import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeMissionMap } from "./normalize";
import { MissionMapQuery } from "./query";

const MISSIONS_LIMIT = 8;

export const getMissionMap = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(MissionMapQuery, {
        id,
        missionsLimit: MISSIONS_LIMIT,
        preview,
    });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeMissionMap(data, preview);
};
