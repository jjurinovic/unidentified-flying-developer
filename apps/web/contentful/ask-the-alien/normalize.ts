import type { AskTheAlienProps } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import type { ResultOf } from "../graphql";
import type { AnsweredQuestionsQuery, AskTheAlienQuery } from "./query";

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

export const normalizeAskTheAlien = (data: ResultOf<typeof AskTheAlienQuery>) => ({
    title: data.askTheAlien?.title ?? undefined,
    intro: data.askTheAlien?.intro ?? undefined,
    limit: data.askTheAlien?.limit ?? undefined,
});
