import { graphql } from "../graphql";

export const AskTheAlienQuery = graphql(`
    query AskTheAlien($id: String!, $preview: Boolean!) {
        askTheAlien(id: $id, preview: $preview) {
            sys {
                id
            }
            title
            intro
            limit
        }
    }
`);

export const AnsweredQuestionsQuery = graphql(`
    query AnsweredQuestions($limit: Int!, $preview: Boolean!) {
        questionCollection(
            where: { answer_exists: true }
            limit: $limit
            order: [sys_firstPublishedAt_DESC]
            preview: $preview
        ) {
            items {
                sys {
                    id
                    firstPublishedAt
                }
                name
                question
                answer
                keepPrivate
                linkedFrom {
                    faqCollection(limit: 1, preview: $preview) {
                        total
                    }
                }
            }
        }
    }
`);
