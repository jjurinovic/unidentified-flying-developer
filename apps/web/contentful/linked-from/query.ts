import { graphql } from "../graphql";

export const AssetArticleLinksQuery = graphql(`
    query AssetArticleLinks($id: String!, $linksLimit: Int!, $preview: Boolean!) {
        asset(id: $id, preview: $preview) {
            linkedFrom {
                imageWithFocalPointCollection(limit: $linksLimit, preview: $preview) {
                    total
                    items {
                        linkedFrom {
                            articleCollection(limit: 1, preview: $preview) {
                                total
                            }
                        }
                    }
                }
            }
        }
    }
`);

export const FocalImageArticleLinksQuery = graphql(`
    query FocalImageArticleLinks($id: String!, $preview: Boolean!) {
        imageWithFocalPoint(id: $id, preview: $preview) {
            linkedFrom {
                articleCollection(limit: 1, preview: $preview) {
                    total
                }
            }
        }
    }
`);
