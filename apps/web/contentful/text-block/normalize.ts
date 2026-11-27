import type { TextBlockProps } from "@ufd/ui/blocks/text-block/TextBlock";
import type { ResultOf } from "../graphql";
import { normalizeRichText } from "../shared/rich-text";
import { inspectFields } from "../shared/inspect";
import type { TextBlockQuery } from "./query";
import { markdownBlocks, markdownHeading, richTextToMarkdown } from "../shared/markdown";

export const normalizeTextBlock = (
    data: ResultOf<typeof TextBlockQuery>,
    preview: boolean,
): TextBlockProps | null =>
    data.textBlock
        ? {
              title: data.textBlock.title ?? undefined,
              content: normalizeRichText(data.textBlock.body),
              inspect: inspectFields(preview, data.textBlock.sys.id, {
                  title: "title",
                  content: "body",
              }),
          }
        : null;

export const textBlockToMarkdown = ({ title, content }: TextBlockProps): string =>
    markdownBlocks(title && markdownHeading(2, title), richTextToMarkdown(content));
