import { ArticleListFragment } from "../article-list/query";
import { graphql } from "../graphql";
import { HeroFragment } from "../hero/query";
import { SeoFragment } from "../seo/query";

export const PageQuery = graphql(
    `
        query Page($slug: String!, $blocksLimit: Int!, $preview: Boolean!) {
            pageCollection(where: { slug: $slug }, limit: 1, preview: $preview) {
                items {
                    sys {
                        id
                    }
                    title
                    slug
                    hero {
                        ...Hero
                    }
                    blocksCollection(limit: $blocksLimit) {
                        items {
                            __typename
                            ... on Entry {
                                sys {
                                    id
                                }
                            }
                            ...ArticleList
                        }
                    }
                    seo {
                        ...Seo
                    }
                }
            }
        }
    `,
    [HeroFragment, ArticleListFragment, SeoFragment],
);

export const PageSlugsQuery = graphql(`
    query PageSlugs($limit: Int!, $preview: Boolean!) {
        pageCollection(limit: $limit, preview: $preview) {
            items {
                slug
            }
        }
    }
`);
