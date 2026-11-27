import { graphql } from "../graphql";
import { SeoFragment } from "../seo/query";
import { FocalImageFragment, ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const MissionQuery = graphql(
    `
        query Mission($slug: String!, $preview: Boolean!) {
            missionCollection(where: { slug: $slug }, limit: 1, preview: $preview) {
                items {
                    sys {
                        id
                    }
                    title
                    summary
                    status
                    planetType
                    year
                    client
                    stack
                    cover {
                        ...FocalImage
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

export const MissionOrderQuery = graphql(`
    query MissionOrder($preview: Boolean!) {
        missionMapCollection(limit: 1, preview: $preview) {
            items {
                sys {
                    id
                }
                missionsCollection(limit: 8) {
                    items {
                        sys {
                            id
                        }
                        title
                        slug
                    }
                }
            }
        }
    }
`);
