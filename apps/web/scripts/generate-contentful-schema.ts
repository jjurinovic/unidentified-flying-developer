import { execFileSync } from "node:child_process";

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";
const token = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !token) {
    console.error("Set CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN in apps/web/.env.local.");
    process.exit(1);
}

const endpoint = `https://graphql.contentful.com/content/v1/spaces/${spaceId}/environments/${environment}`;

execFileSync(
    "gql-tada",
    ["generate", "schema", endpoint, "--header", `Authorization: Bearer ${token}`],
    { stdio: "inherit" },
);
execFileSync("gql-tada", ["generate", "output"], { stdio: "inherit" });
