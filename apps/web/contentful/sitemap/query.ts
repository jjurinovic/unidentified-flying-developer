import { graphql } from "../graphql";

export const SitemapQuery = graphql(`
    query Sitemap($limit: Int!, $preview: Boolean!) {
        pageCollection(limit: $limit, preview: $preview) {
            items {
                slug
                sys {
                    publishedAt
                }
                seo {
                    sys {
                        id
                    }
                    noIndex
                }
            }
        }
        articleCollection(limit: $limit, preview: $preview) {
            items {
                slug
                sys {
                    publishedAt
                }
                seo {
                    sys {
                        id
                    }
                    noIndex
                }
            }
        }
    }
`);
