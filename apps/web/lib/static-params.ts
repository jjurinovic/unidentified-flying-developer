// Cache Components require at least one param at build time, even before any content exists.
const PLACEHOLDER_SLUG = "__placeholder__";

export const slugParams = (slugs: string[]) =>
    (slugs.length > 0 ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));
