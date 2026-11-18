import { graphql } from "../graphql";
import { LinkTargetFragment } from "../shared/link";

export const CallToActionQuery = graphql(
    `
        query CallToAction($id: String!, $preview: Boolean!) {
            callToAction(id: $id, preview: $preview) {
                sys {
                    id
                }
                eyebrow
                headline
                text
                buttonLabel
                buttonUrl
                buttonTarget {
                    ...LinkTarget
                }
            }
        }
    `,
    [LinkTargetFragment],
);
