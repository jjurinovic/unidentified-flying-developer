import type { AskTheAlienProps } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import type { ResultOf } from "../graphql";
import type { AnsweredQuestionsQuery, AskTheAlienQuery } from "./query";
import { markdownBlocks, markdownDate, markdownHeading, markdownMeta } from "../shared/markdown";

export const normalizeTransmissions = (
    data: ResultOf<typeof AnsweredQuestionsQuery>,
): AskTheAlienProps["transmissions"] =>
    (data.questionCollection?.items ?? []).flatMap((item) =>
        item?.name && item.question && item.answer
            ? [
                  {
                      id: item.sys.id,
                      name: item.name,
                      question: item.question,
                      answer: item.answer,
                      askedAt: item.sys.firstPublishedAt ?? undefined,
                  },
              ]
            : [],
    );

export const normalizeAskTheAlien = (data: ResultOf<typeof AskTheAlienQuery>) => {
    const askTheAlien = data.askTheAlien;

    if (!askTheAlien) {
        return null;
    }

    return {
        title: askTheAlien.title ?? undefined,
        intro: askTheAlien.intro ?? undefined,
        limit: askTheAlien.limit ?? undefined,
    };
};

export const askTheAlienToMarkdown = ({
    title,
    intro,
    transmissions,
}: Omit<AskTheAlienProps, "action">): string =>
    markdownBlocks(
        markdownHeading(2, title),
        intro,
        ...transmissions.map(({ name, question, answer, askedAt }) =>
            markdownBlocks(
                markdownHeading(3, question),
                `_${markdownMeta(name, markdownDate(askedAt))}_`,
                answer,
            ),
        ),
    );
