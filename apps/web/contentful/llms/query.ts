import { graphql } from "../graphql";

export const LlmsQuery = graphql(`
    query Llms($limit: Int!, $preview: Boolean!) {
        pageCollection(limit: $limit, preview: $preview) {
            items {
                title
                slug
                seo {
                    sys {
                        id
                    }
                    description
                    noIndex
                }
            }
        }
        articleCollection(limit: $limit, preview: $preview, order: [publishedAt_DESC]) {
            items {
                title
                slug
                teaser
                seo {
                    sys {
                        id
                    }
                    description
                    noIndex
                }
            }
        }
    }
`);
