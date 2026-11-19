import type { CallToActionProps } from "@ufd/ui/blocks/call-to-action/CallToAction";
import type { ResultOf } from "../graphql";
import { normalizeHref } from "../shared/link";
import type { CallToActionQuery } from "./query";

export const normalizeCallToAction = (
    data: ResultOf<typeof CallToActionQuery>,
): CallToActionProps | null => {
    const callToAction = data.callToAction;
    if (!callToAction?.headline) {
        return null;
    }

    const href = normalizeHref(callToAction.buttonTarget) ?? callToAction.buttonUrl ?? undefined;

    return {
        eyebrow: callToAction.eyebrow ?? undefined,
        headline: callToAction.headline,
        text: callToAction.text ?? undefined,
        action:
            callToAction.buttonLabel && href
                ? { label: callToAction.buttonLabel, href }
                : undefined,
    };
};
