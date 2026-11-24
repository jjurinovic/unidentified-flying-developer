import type { FaqProps } from "@ufd/ui/blocks/faq/Faq";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeFaq } from "./normalize";
import { FaqQuery } from "./query";

const QUESTIONS_LIMIT = 20;

export const getFaq = async (id: string): Promise<FaqProps | null> => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(FaqQuery, { id, questionsLimit: QUESTIONS_LIMIT, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));

    return normalizeFaq(data, preview);
};
