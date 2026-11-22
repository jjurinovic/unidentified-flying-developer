import { TextBlock } from "@ufd/ui/blocks/text-block/TextBlock";
import { getTextBlock } from "@/contentful/text-block/fetch";
import type { BlockProps } from "../types";

export const TextBlockBlock = async ({ id }: BlockProps) => {
    const textBlock = await getTextBlock(id);
    return textBlock && <TextBlock {...textBlock} />;
};
