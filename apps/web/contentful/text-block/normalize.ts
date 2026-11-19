import type { TextBlockProps } from "@ufd/ui/blocks/text-block/TextBlock";
import type { ResultOf } from "../graphql";
import { normalizeRichText } from "../shared/rich-text";
import type { TextBlockQuery } from "./query";

export const normalizeTextBlock = (data: ResultOf<typeof TextBlockQuery>): TextBlockProps => ({
    content: normalizeRichText(data.textBlock?.body),
});
