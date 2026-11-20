import type { TextBlockProps } from "@ufd/ui/blocks/text-block/TextBlock";
import type { ResultOf } from "../graphql";
import { normalizeRichText } from "../shared/rich-text";
import type { TextBlockQuery } from "./query";
import { richTextToMarkdown } from "../shared/markdown";

export const normalizeTextBlock = (data: ResultOf<typeof TextBlockQuery>): TextBlockProps => ({
    content: normalizeRichText(data.textBlock?.body),
});

export const textBlockToMarkdown = ({ content }: TextBlockProps): string =>
    richTextToMarkdown(content);
