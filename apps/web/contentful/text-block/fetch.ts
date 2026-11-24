import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeTextBlock } from "./normalize";
import { TextBlockQuery } from "./query";

export const getTextBlock = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(TextBlockQuery, { id, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeTextBlock(data, preview);
};
