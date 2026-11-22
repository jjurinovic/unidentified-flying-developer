const MAX_ENTRY_TAGS = 120;

export const cacheTags = {
    entry: (id: string) => `contentful:entry:${id}`,
    contentType: (id: string) => `contentful:type:${id}`,
    articleCards: () => "contentful:article-cards",
};

export const entryTagsIn = (data: unknown): string[] => {
    const ids = new Set<string>();

    const visit = (value: unknown) => {
        if (Array.isArray(value)) {
            value.forEach(visit);
            return;
        }

        if (value === null || typeof value !== "object") {
            return;
        }

        const sys = (value as { sys?: { id?: unknown } }).sys;

        if (typeof sys?.id === "string") {
            ids.add(sys.id);
        }

        Object.values(value).forEach(visit);
    };

    visit(data);

    if (ids.size > MAX_ENTRY_TAGS && process.env.NODE_ENV === "development") {
        throw new Error(
            `Found ${ids.size} entry tags, but Next.js keeps at most 128 tags per cache entry. Tag collections by content type instead.`,
        );
    }

    return [...ids].map(cacheTags.entry);
};
