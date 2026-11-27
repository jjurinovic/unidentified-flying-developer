import { graphql } from "../graphql";
import { FocalImageFragment } from "../shared/image";

export const ArticleListFragment = graphql(`
    fragment ArticleList on ArticleList {
        sys {
            id
        }
        title
        limit
        pageSize
        showCategoryFilter
        category {
            sys {
                id
            }
        }
    }
`);

export const ArticleListQuery = graphql(
    `
        query ArticleList($id: String!, $preview: Boolean!) {
            articleList(id: $id, preview: $preview) {
                ...ArticleList
            }
        }
    `,
    [ArticleListFragment],
);

export const ArticleCardFragment = graphql(
    `
        fragment ArticleCard on Article {
            sys {
                id
            }
            title
            slug
            teaser
            publishedAt
            category {
                sys {
                    id
                }
                name
                slug
            }
            cover {
                ...FocalImage
            }
        }
    `,
    [FocalImageFragment],
);

export const ArticlesQuery = graphql(
    `
        query Articles($limit: Int!, $where: ArticleFilter, $preview: Boolean!) {
            articleCollection(
                limit: $limit
                where: $where
                order: [publishedAt_DESC]
                preview: $preview
            ) {
                items {
                    ...ArticleCard
                }
            }
        }
    `,
    [ArticleCardFragment],
);
