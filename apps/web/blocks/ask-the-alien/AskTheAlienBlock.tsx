import { AskTheAlien } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import { submitQuestion } from "@/contentful/ask-the-alien/actions";
import { getAskTheAlien } from "@/contentful/ask-the-alien/fetch";
import type { BlockProps } from "../types";

export const AskTheAlienBlock = async ({ id }: BlockProps) => {
    const askTheAlien = await getAskTheAlien(id);
    return askTheAlien && <AskTheAlien {...askTheAlien} action={submitQuestion} />;
};
