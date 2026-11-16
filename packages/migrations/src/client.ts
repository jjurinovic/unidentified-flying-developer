import type { ContentfulConfig } from "./config.ts";

const BASE_URL = "https://api.contentful.com";
const MAX_RETRIES = 5;

export interface Sys {
    id: string;
    version: number;
    publishedVersion?: number;
}

export interface Entry {
    sys: Sys & { contentType: { sys: { id: string } } };
    fields: Record<string, Record<string, unknown>>;
}

export interface Locale {
    sys: Sys;
    code: string;
    name: string;
    default: boolean;
    fallbackCode: string | null;
    optional: boolean;
    contentDeliveryApi: boolean;
    contentManagementApi: boolean;
}

export type LocaleInput = Pick<Locale, "code" | "name"> &
    Partial<Pick<Locale, "fallbackCode" | "optional">>;

interface Collection<T> {
    total: number;
    items: T[];
}

export type EntryFields = Record<string, unknown>;

export class ContentfulError extends Error {
    status: number;
    details: unknown;

    constructor(method: string, path: string, status: number, details: unknown) {
        const message = (details as { message?: string } | undefined)?.message ?? "Request failed";
        super(`${method} ${path} → ${status}: ${message}`);
        this.name = "ContentfulError";
        this.status = status;
        this.details = details;
    }
}

export function link(id: string, linkType: "Entry" | "Asset" = "Entry") {
    return { sys: { type: "Link", linkType, id } };
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function createClient(config: ContentfulConfig) {
    const envPath = `/spaces/${config.spaceId}/environments/${config.environment}`;
    let defaultLocale: string | undefined;

    async function request<T>(
        method: "GET" | "POST" | "PUT" | "DELETE",
        path: string,
        options: { body?: unknown; headers?: Record<string, string> } = {},
    ): Promise<T> {
        for (let attempt = 0; ; attempt++) {
            const response = await fetch(`${BASE_URL}${envPath}${path}`, {
                method,
                headers: {
                    Authorization: `Bearer ${config.token}`,
                    "Content-Type": "application/vnd.contentful.management.v1+json",
                    ...options.headers,
                },
                body: options.body === undefined ? undefined : JSON.stringify(options.body),
            });

            if (response.status === 429 && attempt < MAX_RETRIES) {
                const resetSeconds =
                    Number(response.headers.get("X-Contentful-RateLimit-Reset")) || 1;
                await sleep(resetSeconds * 1000);
                continue;
            }

            const text = await response.text();
            const data: unknown = text ? JSON.parse(text) : undefined;

            if (!response.ok) {
                throw new ContentfulError(method, path, response.status, data);
            }

            return data as T;
        }
    }

    async function getOrNull<T>(path: string): Promise<T | null> {
        try {
            return await request<T>("GET", path);
        } catch (error) {
            if (error instanceof ContentfulError && error.status === 404) return null;
            throw error;
        }
    }

    async function getLocales(): Promise<Locale[]> {
        const { items } = await request<Collection<Locale>>("GET", "/locales");
        return items;
    }

    async function getDefaultLocale(): Promise<string> {
        if (!defaultLocale) {
            const found = (await getLocales()).find((locale) => locale.default);
            if (!found) throw new Error("Environment has no default locale.");
            defaultLocale = found.code;
        }
        return defaultLocale;
    }

    async function localize(fields: EntryFields) {
        const locale = await getDefaultLocale();
        return Object.fromEntries(
            Object.entries(fields).map(([key, value]) => [key, { [locale]: value }]),
        );
    }

    function versionHeader(version: number) {
        return { "X-Contentful-Version": String(version) };
    }

    function publishEntry(entry: Entry) {
        return request<Entry>("PUT", `/entries/${entry.sys.id}/published`, {
            headers: versionHeader(entry.sys.version),
        });
    }

    return {
        config,
        request,
        getLocales,
        getDefaultLocale,
        publishEntry,

        createLocale(input: LocaleInput) {
            return request<Locale>("POST", "/locales", {
                body: { fallbackCode: null, optional: false, ...input },
            });
        },

        async updateLocale(locale: Locale, changes: Partial<LocaleInput>) {
            const updated = await request<Locale>("PUT", `/locales/${locale.sys.id}`, {
                body: {
                    code: locale.code,
                    name: locale.name,
                    fallbackCode: locale.fallbackCode,
                    optional: locale.optional,
                    contentDeliveryApi: locale.contentDeliveryApi,
                    contentManagementApi: locale.contentManagementApi,
                    ...changes,
                },
                headers: versionHeader(locale.sys.version),
            });
            defaultLocale = undefined;
            return updated;
        },

        async hasContentType(id: string) {
            return (await getOrNull(`/content_types/${id}`)) !== null;
        },

        getEntry(id: string) {
            return getOrNull<Entry>(`/entries/${id}`);
        },

        getEntries(query: Record<string, string> = {}) {
            const params = new URLSearchParams(query);
            return request<Collection<Entry>>("GET", `/entries?${params}`);
        },

        async createEntry(
            contentTypeId: string,
            fields: EntryFields,
            { publish = true }: { publish?: boolean } = {},
        ) {
            const entry = await request<Entry>("POST", "/entries", {
                body: { fields: await localize(fields) },
                headers: { "X-Contentful-Content-Type": contentTypeId },
            });
            return publish ? publishEntry(entry) : entry;
        },

        async upsertEntry(
            id: string,
            contentTypeId: string,
            fields: EntryFields,
            { publish = true }: { publish?: boolean } = {},
        ) {
            const existing = await getOrNull<Entry>(`/entries/${id}`);
            const entry = await request<Entry>("PUT", `/entries/${id}`, {
                body: { fields: await localize(fields) },
                headers: existing
                    ? versionHeader(existing.sys.version)
                    : { "X-Contentful-Content-Type": contentTypeId },
            });
            return publish ? publishEntry(entry) : entry;
        },

        async deleteEntry(id: string) {
            const existing = await getOrNull<Entry>(`/entries/${id}`);
            if (!existing) return;
            if (existing.sys.publishedVersion) {
                await request("DELETE", `/entries/${id}/published`);
            }
            await request("DELETE", `/entries/${id}`);
        },
    };
}

export type ContentfulClient = ReturnType<typeof createClient>;
