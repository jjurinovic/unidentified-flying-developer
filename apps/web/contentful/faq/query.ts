import { graphql } from "../graphql";

export const FaqQuery = graphql(`
    query Faq($id: String!, $questionsLimit: Int!, $preview: Boolean!) {
        faq(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            intro
            questionsCollection(limit: $questionsLimit) {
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
