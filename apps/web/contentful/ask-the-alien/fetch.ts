import type { AskTheAlienProps } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeAskTheAlien, normalizeTransmissions } from "./normalize";
import { AnsweredQuestionsQuery, AskTheAlienQuery } from "./query";

const DEFAULT_LIMIT = 24;

export const getAskTheAlien = async (id: string): Promise<Omit<AskTheAlienProps, "action">> => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const askTheAlienData = await queryContentful(AskTheAlienQuery, { id, preview });
    const askTheAlien = normalizeAskTheAlien(askTheAlienData);
    const questionsData = await queryContentful(AnsweredQuestionsQuery, {
        limit: askTheAlien.limit ?? DEFAULT_LIMIT,
        preview,
    });

    cacheTag(
        cacheTags.entry(id),
        cacheTags.contentType("question"),
        ...entryTagsIn(askTheAlienData),
        ...entryTagsIn(questionsData),
    );

    return {
        title: askTheAlien.title,
        intro: askTheAlien.intro,
        transmissions: normalizeTransmissions(questionsData),
    };
};
