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

export const ArticleSlugsQuery = graphql(`
    query ArticleSlugs($limit: Int!, $preview: Boolean!) {
        articleCollection(limit: $limit, preview: $preview) {
            items {
                slug
            }
        }
    }
`);
