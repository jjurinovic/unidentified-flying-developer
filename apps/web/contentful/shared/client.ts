import { print } from "@0no-co/graphql.web";
import type { TadaDocumentNode } from "gql.tada";
import { contentfulConfig } from "./config";

interface GraphQLResponse<Result> {
    data?: Result;
    errors?: { message: string; extensions?: { contentful?: { code?: string } } }[];
}

const UNRESOLVABLE_LINK = "UNRESOLVABLE_LINK";

export const queryContentful = async <Result, Variables extends { preview: boolean }>(
    document: TadaDocumentNode<Result, Variables>,
    variables: Variables,
): Promise<Result> => {
    const { spaceId, environment } = contentfulConfig;
    const token = variables.preview
        ? contentfulConfig.previewAccessToken
        : contentfulConfig.accessToken;

    const response = await fetch(
        `https://graphql.contentful.com/content/v1/spaces/${spaceId}/environments/${environment}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ query: print(document), variables }),
        },
    );

    const { data, errors = [] } = (await response.json()) as GraphQLResponse<Result>;
    const fatalErrors = errors.filter(
        (error) => error.extensions?.contentful?.code !== UNRESOLVABLE_LINK,
    );

    if (!response.ok || !data || fatalErrors.length > 0) {
        const messages = fatalErrors.map((error) => error.message).join("; ");
        throw new Error(`Contentful query failed (${response.status}): ${messages}`);
    }

    return data;
};
