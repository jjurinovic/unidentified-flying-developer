import type { FaqProps } from "@ufd/ui/blocks/faq/Faq";
import type { ResultOf } from "../graphql";
import type { FaqQuery } from "./query";

export const normalizeFaq = (data: ResultOf<typeof FaqQuery>): FaqProps => ({
    title: data.faq?.title ?? undefined,
    intro: data.faq?.intro ?? undefined,
    items: (data.faq?.questionsCollection?.items ?? []).flatMap((item) =>
        item?.question && item.answer
            ? [{ id: item.sys.id, question: item.question, answer: item.answer }]
            : [],
    ),
});
