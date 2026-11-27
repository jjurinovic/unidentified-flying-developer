import { contentfulConfig } from "./config";

const BASE_URL = "https://api.contentful.com";

let defaultLocale: string | undefined;

const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
    const { spaceId, environment, managementToken } = contentfulConfig;
    const response = await fetch(
        `${BASE_URL}/spaces/${spaceId}/environments/${environment}${path}`,
        {
            ...init,
            headers: {
                Authorization: `Bearer ${managementToken}`,
                "Content-Type": "application/vnd.contentful.management.v1+json",
                ...init.headers,
            },
        },
    );

    if (!response.ok) {
        throw new Error(`Contentful Management API ${path} failed (${response.status})`);
    }
    return (await response.json()) as T;
};

const getDefaultLocale = async () => {
    if (!defaultLocale) {
        const { items } = await request<{ items: { code: string; default: boolean }[] }>(
            "/locales",
        );
        defaultLocale = items.find((locale) => locale.default)?.code ?? "en-US";
    }
    return defaultLocale;
};

export const createDraftEntry = async (
    contentType: string,
    fields: Record<string, string | boolean | undefined>,
) => {
    const locale = await getDefaultLocale();
    const localized = Object.fromEntries(
        Object.entries(fields)
            .filter(([, value]) => value !== undefined)
            .map(([key, value]) => [key, { [locale]: value }]),
    );

    await request("/entries", {
        method: "POST",
        headers: { "X-Contentful-Content-Type": contentType },
        body: JSON.stringify({ fields: localized }),
    });
};
