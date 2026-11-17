import { graphql } from "../graphql";
import { ImageFragment } from "../shared/image";

export const SeoFragment = graphql(
    `
        fragment Seo on Seo {
            sys {
                id
            }
            title
            description
            noIndex
            image {
                ...Image
            }
        }
    `,
    [ImageFragment],
);
