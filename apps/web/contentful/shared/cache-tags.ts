export const cacheTags = {
    entry: (id: string) => `contentful:entry:${id}`,
    contentType: (id: string) => `contentful:type:${id}`,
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
    return [...ids].map(cacheTags.entry);
};
