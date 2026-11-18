import { graphql } from "../graphql";
import { FocalImageFragment } from "../shared/image";

export const SeoFragment = graphql(
    `
        fragment Seo on Seo {
            sys {
                id
            }
            title
            description
            noIndex
            shareImage {
                ...FocalImage
            }
        }
    `,
    [FocalImageFragment],
);
