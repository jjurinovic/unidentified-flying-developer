import type { FaqProps } from "@ufd/ui/blocks/faq/Faq";
import type { ResultOf } from "../graphql";
import { inspectFields } from "../shared/inspect";
import type { FaqQuery } from "./query";
import { markdownBlocks, markdownHeading } from "../shared/markdown";

export const normalizeFaq = (
    data: ResultOf<typeof FaqQuery>,
    preview: boolean,
): FaqProps | null => {
    const faq = data.faq;

    if (!faq) {
        return null;
    }

    return {
        title: faq.title ?? undefined,
        intro: faq.intro ?? undefined,
        inspect: inspectFields(preview, faq.sys.id, { title: "title", intro: "intro" }),
        items: (faq.questionsCollection?.items ?? []).flatMap((item) =>
            item?.question && item.answer
                ? [
                      {
                          id: item.sys.id,
                          question: item.question,
                          answer: item.answer,
                          inspect: inspectFields(preview, item.sys.id, {
                              question: "question",
                              answer: "answer",
                          }),
                      },
                  ]
                : [],
        ),
    };
};

export const faqToMarkdown = ({ title, intro, items }: FaqProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        intro,
        ...items.map(({ question, answer }) =>
            markdownBlocks(markdownHeading(3, question), answer),
        ),
    );
