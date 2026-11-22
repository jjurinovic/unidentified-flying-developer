import { graphql } from "../graphql";

export const TimelineQuery = graphql(`
    query Timeline($id: String!, $entriesLimit: Int!, $preview: Boolean!) {
        timeline(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            entriesCollection(limit: $entriesLimit) {
                items {
                    sys {
                        id
                    }
                    period
                    title
                    place
                    description
                }
            }
        }
    }
`);
