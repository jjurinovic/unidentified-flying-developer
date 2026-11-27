import { graphql } from "../graphql";
import { ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const TextBlockQuery = graphql(
    `
        query TextBlock($id: String!, $preview: Boolean!) {
            textBlock(id: $id, preview: $preview) {
                sys {
                    id
                }
                title
                image {
                    ...Image
                }
                imageCaption
                body {
                    json
                    links {
                        entries {
                            hyperlink {
                                ...LinkTarget
                            }
                        }
                        assets {
                            block {
                                ...Image
                            }
                        }
                    }
                }
            }
        }
    `,
    [ImageFragment, LinkTargetFragment],
);
