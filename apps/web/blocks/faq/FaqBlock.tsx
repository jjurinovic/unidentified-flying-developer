import { Faq } from "@ufd/ui/blocks/faq/Faq";
import { getFaq } from "@/contentful/faq/fetch";
import type { BlockProps } from "../types";

export const FaqBlock = async ({ id }: BlockProps) => {
    const faq = await getFaq(id);
    return faq && <Faq {...faq} />;
};
