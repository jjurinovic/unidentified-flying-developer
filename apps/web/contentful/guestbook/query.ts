import { graphql } from "../graphql";

export const GuestbookQuery = graphql(`
    query Guestbook($id: String!, $preview: Boolean!) {
        guestbook(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            intro
            limit
        }
    }
`);

export const SightingsQuery = graphql(`
    query Sightings($limit: Int!, $preview: Boolean!) {
        sightingCollection(limit: $limit, order: [sys_firstPublishedAt_DESC], preview: $preview) {
            items {
                sys {
                    id
                    firstPublishedAt
                }
                name
                kind
                location
                message
            }
        }
    }
`);
