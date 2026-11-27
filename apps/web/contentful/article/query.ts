import { graphql } from "../graphql";
import { SeoFragment } from "../seo/query";
import { FocalImageFragment, ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const ArticleQuery = graphql(
    `
        query Article($slug: String!, $preview: Boolean!) {
            articleCollection(where: { slug: $slug }, limit: 1, preview: $preview) {
                items {
                    sys {
                        id
                    }
                    title
                    teaser
                    publishedAt
                    tags
                    cover {
                        ...FocalImage
                    }
                    author {
                        sys {
                            id
                        }
                        name
                    }
                    category {
                        sys {
                            id
                        }
                        name
                    }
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
                    seo {
                        ...Seo
                    }
                }
            }
        }
    `,
    [FocalImageFragment, ImageFragment, LinkTargetFragment, SeoFragment],
);

export const ArticleOrderQuery = graphql(`
    query ArticleOrder($preview: Boolean!) {
        articleCollection(limit: 100, order: [publishedAt_DESC], preview: $preview) {
            items {
                sys {
                    id
                }
                title
                slug
            }
        }
    }
`);
