import { initGraphQLTada } from "gql.tada";
import type { introspection } from "./graphql-env.d.ts";

export const graphql = initGraphQLTada<{
    introspection: introspection;
    scalars: {
        DateTime: string;
        JSON: unknown;
        Dimension: number;
        HexColor: string;
        Quality: number;
    };
}>();

export { readFragment } from "gql.tada";
export type { FragmentOf, ResultOf, VariablesOf } from "gql.tada";
