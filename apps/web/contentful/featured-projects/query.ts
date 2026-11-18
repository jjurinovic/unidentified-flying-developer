import { graphql } from "../graphql";
import { FocalImageFragment } from "../shared/image";

export const FeaturedProjectsQuery = graphql(
    `
        query FeaturedProjects($id: String!, $preview: Boolean!) {
            featuredProjects(id: $id, preview: $preview) {
                sys {
                    id
                }
                title
                projectsCollection(limit: 3) {
                    items {
                        sys {
                            id
                        }
                        title
                        summary
                        tags
                        url
                        image {
                            ...FocalImage
                        }
                    }
                }
            }
        }
    `,
    [FocalImageFragment],
);
