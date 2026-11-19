import { TextBlock } from "@ufd/ui/blocks/text-block/TextBlock";
import { getTextBlock } from "@/contentful/text-block/fetch";
import type { BlockProps } from "../types";

export const TextBlockBlock = async ({ id }: BlockProps) => (
    <TextBlock {...await getTextBlock(id)} />
);
