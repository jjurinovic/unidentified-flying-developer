import { graphql } from "../graphql";
import { FocalImageFragment } from "../shared/image";

export const FeaturedArticlesQuery = graphql(
    `
        query FeaturedArticles($id: String!, $articlesLimit: Int!, $preview: Boolean!) {
            featuredArticles(id: $id, preview: $preview) {
                sys {
                    id
                }
                title
                articlesCollection(limit: $articlesLimit) {
                    items {
                        sys {
                            id
                        }
                        title
                        slug
                        teaser
                        tags
                        cover {
                            ...FocalImage
                        }
                    }
                }
            }
        }
    `,
    [FocalImageFragment],
);
