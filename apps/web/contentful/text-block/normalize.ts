import type { TextBlockProps } from "@ufd/ui/blocks/text-block/TextBlock";
import type { ResultOf } from "../graphql";
import { normalizeRichText } from "../shared/rich-text";
import { inspectFields } from "../shared/inspect";
import type { TextBlockQuery } from "./query";
import { richTextToMarkdown } from "../shared/markdown";

export const normalizeTextBlock = (
    data: ResultOf<typeof TextBlockQuery>,
    preview: boolean,
): TextBlockProps | null =>
    data.textBlock
        ? {
              content: normalizeRichText(data.textBlock.body),
              inspect: inspectFields(preview, data.textBlock.sys.id, { content: "body" }),
          }
        : null;

export const textBlockToMarkdown = ({ content }: TextBlockProps): string =>
    richTextToMarkdown(content);
