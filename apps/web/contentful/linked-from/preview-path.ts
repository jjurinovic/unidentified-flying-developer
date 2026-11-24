import { articlePath, HOME_SLUG, missionPath, pagePath } from "@/lib/routes";
import { contentfulConfig } from "../shared/config";

const PREVIEW_API_URL = "https://preview.contentful.com";
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MAX_DEPTH = 4;
const MAX_PARENTS = 10;

interface PreviewEntry {
    sys: { id: string; contentType: { sys: { id: string } } };
    fields: { slug?: unknown };
}

const request = async <T>(path: string): Promise<T | null> => {
    const { spaceId, environment, previewAccessToken } = contentfulConfig;
    const response = await fetch(
        `${PREVIEW_API_URL}/spaces/${spaceId}/environments/${environment}${path}`,
        { headers: { Authorization: `Bearer ${previewAccessToken}` }, cache: "no-store" },
    );

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Contentful Preview API ${path} failed (${response.status})`);
    }

    return (await response.json()) as T;
};

const getEntry = (id: string) => request<PreviewEntry>(`/entries/${encodeURIComponent(id)}`);

const getLinkingEntries = async (id: string): Promise<PreviewEntry[]> => {
    const params = new URLSearchParams({
        links_to_entry: id,
        limit: String(MAX_PARENTS),
        include: "0",
    });
    const result = await request<{ items: PreviewEntry[] }>(`/entries?${params}`);
    return result?.items ?? [];
};

const pathOf = ({ sys, fields }: PreviewEntry): string | null => {
    const slug = fields.slug;

    if (typeof slug !== "string") {
        return null;
    }

    const contentType = sys.contentType.sys.id;

    if (contentType === "page" && (slug === HOME_SLUG || SLUG_PATTERN.test(slug))) {
        return pagePath(slug);
    }

    if (contentType === "article" && SLUG_PATTERN.test(slug)) {
        return articlePath(slug);
    }

    if (contentType === "mission" && SLUG_PATTERN.test(slug)) {
        return missionPath(slug);
    }

    return null;
};

export const findPreviewPath = async (id: string): Promise<string | null> => {
    const entry = await getEntry(id);

    if (!entry) {
        return null;
    }

    const seen = new Set([entry.sys.id]);
    let level = [entry];

    for (let depth = 0; depth <= MAX_DEPTH && level.length > 0; depth++) {
        for (const candidate of level) {
            const path = pathOf(candidate);

            if (path) {
                return path;
            }
        }

        const parents = await Promise.all(level.map(({ sys }) => getLinkingEntries(sys.id)));
        level = parents.flat().filter(({ sys }) => !seen.has(sys.id));
        level.forEach(({ sys }) => seen.add(sys.id));
    }

    return null;
};
