import type { TextBlockProps } from "@ufd/ui/blocks/text-block/TextBlock";
import type { ResultOf } from "../graphql";
import { normalizeImage } from "../shared/image";
import { normalizeRichText } from "../shared/rich-text";
import { inspectFields } from "../shared/inspect";
import type { TextBlockQuery } from "./query";
import {
    markdownBlocks,
    markdownHeading,
    markdownImage,
    richTextToMarkdown,
} from "../shared/markdown";

export const normalizeTextBlock = (
    data: ResultOf<typeof TextBlockQuery>,
    preview: boolean,
): TextBlockProps | null =>
    data.textBlock
        ? {
              title: data.textBlock.title ?? undefined,
              image: normalizeImage(data.textBlock.image),
              imageCaption: data.textBlock.imageCaption ?? undefined,
              content: normalizeRichText(data.textBlock.body),
              inspect: inspectFields(preview, data.textBlock.sys.id, {
                  title: "title",
                  image: "image",
                  imageCaption: "imageCaption",
                  content: "body",
              }),
          }
        : null;

export const textBlockToMarkdown = ({
    title,
    image,
    imageCaption,
    content,
}: TextBlockProps): string =>
    markdownBlocks(
        title && markdownHeading(2, title),
        image && markdownImage(image),
        imageCaption && `_${imageCaption}_`,
        richTextToMarkdown(content),
    );
