import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeCallToAction } from "./normalize";
import { CallToActionQuery } from "./query";

export const getCallToAction = async (id: string) => {
    "use cache";
    cacheLife("max");

    const data = await queryContentful(CallToActionQuery, { id, preview: await isPreview() });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeCallToAction(data);
};
