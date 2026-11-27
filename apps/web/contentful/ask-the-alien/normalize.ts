import type { AskTheAlienProps } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import type { ResultOf } from "../graphql";
import { inspectFields } from "../shared/inspect";
import type { AnsweredQuestionsQuery, AskTheAlienQuery } from "./query";
import { markdownBlocks, markdownDate, markdownHeading, markdownMeta } from "../shared/markdown";

export const normalizeTransmissions = (
    data: ResultOf<typeof AnsweredQuestionsQuery>,
    preview: boolean,
): AskTheAlienProps["transmissions"] =>
    (data.questionCollection?.items ?? []).flatMap((item) =>
        item?.name &&
        item.question &&
        item.answer &&
        !item.keepPrivate &&
        !item.linkedFrom?.faqCollection?.total
            ? [
                  {
                      id: item.sys.id,
                      name: item.name,
                      question: item.question,
                      answer: item.answer,
                      askedAt: item.sys.firstPublishedAt ?? undefined,
                      inspect: inspectFields(preview, item.sys.id, {
                          name: "name",
                          question: "question",
                          answer: "answer",
                      }),
                  },
              ]
            : [],
    );

export const normalizeAskTheAlien = (data: ResultOf<typeof AskTheAlienQuery>, preview: boolean) => {
    const askTheAlien = data.askTheAlien;

    if (!askTheAlien) {
        return null;
    }

    return {
        title: askTheAlien.title ?? undefined,
        intro: askTheAlien.intro ?? undefined,
        limit: askTheAlien.limit ?? undefined,
        inspect: inspectFields(preview, askTheAlien.sys.id, { title: "title", intro: "intro" }),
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
