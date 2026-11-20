import { graphql } from "../graphql";

export const FaqQuery = graphql(`
    query Faq($id: String!, $preview: Boolean!) {
        faq(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            intro
            questionsCollection(limit: 20) {
                items {
                    sys {
                        id
                    }
                    question
                    answer
                }
            }
        }
    }
`);
