import { graphql } from "../graphql";

export const StatsQuery = graphql(`
    query Stats($id: String!, $itemsLimit: Int!, $preview: Boolean!) {
        stats(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            itemsCollection(limit: $itemsLimit) {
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
