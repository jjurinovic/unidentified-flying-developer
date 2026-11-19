import { CallToAction } from "@ufd/ui/blocks/call-to-action/CallToAction";
import { getCallToAction } from "@/contentful/call-to-action/fetch";
import type { BlockProps } from "../types";

export const CallToActionBlock = async ({ id }: BlockProps) => {
    const callToAction = await getCallToAction(id);
    return callToAction && <CallToAction {...callToAction} />;
};
