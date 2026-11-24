import { graphql } from "../graphql";

export const IndexedSeoFragment = graphql(`
    fragment IndexedSeo on Seo {
        sys {
            id
        }
        description
        noIndex
    }
`);

export const ContentIndexQuery = graphql(
    `
        query ContentIndex($limit: Int!, $preview: Boolean!) {
            pageCollection(limit: $limit, preview: $preview) {
                items {
                    sys {
                        publishedAt
                    }
                    title
                    slug
                    seo {
                        ...IndexedSeo
                    }
                }
            }
            articleCollection(limit: $limit, preview: $preview, order: [publishedAt_DESC]) {
                items {
                    sys {
                        publishedAt
                    }
                    title
                    slug
                    teaser
                    seo {
                        ...IndexedSeo
                    }
                }
            }
            missionCollection(limit: $limit, preview: $preview, order: [title_ASC]) {
                items {
                    sys {
                        publishedAt
                    }
                    title
                    slug
                    summary
                    seo {
                        ...IndexedSeo
                    }
                }
            }
        }
    `,
    [IndexedSeoFragment],
);
