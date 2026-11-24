import type { CallToActionProps } from "@ufd/ui/blocks/call-to-action/CallToAction";
import type { ResultOf } from "../graphql";
import { normalizeHref } from "../shared/link";
import { inspectFields } from "../shared/inspect";
import type { CallToActionQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownLink } from "../shared/markdown";

export const normalizeCallToAction = (
    data: ResultOf<typeof CallToActionQuery>,
    preview: boolean,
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
        inspect: inspectFields(preview, callToAction.sys.id, {
            eyebrow: "eyebrow",
            headline: "headline",
            text: "text",
            action: "buttonLabel",
        }),
    };
};

export const callToActionToMarkdown = ({
    eyebrow,
    headline,
    text,
    action,
}: CallToActionProps): string =>
    markdownBlocks(
        eyebrow && `_${eyebrow}_`,
        markdownHeading(2, headline),
        text,
        action && markdownLink(action.label, action.href),
    );
