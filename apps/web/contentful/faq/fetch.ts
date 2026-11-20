import type { FaqProps } from "@ufd/ui/blocks/faq/Faq";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeFaq } from "./normalize";
import { FaqQuery } from "./query";

export const getFaq = async (id: string): Promise<FaqProps> => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(FaqQuery, { id, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));

    return normalizeFaq(data);
};
