import { graphql } from "../graphql";

export const StatsQuery = graphql(`
    query Stats($id: String!, $preview: Boolean!) {
        stats(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            itemsCollection(limit: 4) {
                items {
                    sys {
                        id
                    }
                    value
                    label
                }
            }
        }
    }
`);
