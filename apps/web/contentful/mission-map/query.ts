import { graphql } from "../graphql";

export const MissionMapQuery = graphql(`
    query MissionMap($id: String!, $missionsLimit: Int!, $preview: Boolean!) {
        missionMap(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            missionsCollection(limit: $missionsLimit) {
                items {
                    sys {
                        id
                    }
                    title
                    slug
                    summary
                    status
                    planetType
                }
            }
        }
    }
`);
