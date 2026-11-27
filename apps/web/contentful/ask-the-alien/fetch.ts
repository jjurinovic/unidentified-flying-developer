import type { AskTheAlienProps } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeAskTheAlien, normalizeTransmissions } from "./normalize";
import { AnsweredQuestionsQuery, AskTheAlienQuery } from "./query";

const DEFAULT_LIMIT = 24;

export const getAskTheAlien = async (
    id: string,
): Promise<Omit<AskTheAlienProps, "action"> | null> => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const askTheAlienData = await queryContentful(AskTheAlienQuery, { id, preview });
    const askTheAlien = normalizeAskTheAlien(askTheAlienData, preview);

    cacheTag(cacheTags.entry(id), ...entryTagsIn(askTheAlienData));

    if (!askTheAlien) {
        return null;
    }

    const questionsData = await queryContentful(AnsweredQuestionsQuery, {
        limit: askTheAlien.limit ?? DEFAULT_LIMIT,
        preview,
    });

    cacheTag(cacheTags.contentType("question"), cacheTags.contentType("faq"));

    return {
        title: askTheAlien.title,
        intro: askTheAlien.intro,
        inspect: askTheAlien.inspect,
        transmissions: normalizeTransmissions(questionsData, preview),
    };
};
