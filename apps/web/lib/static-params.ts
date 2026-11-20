import { getArticleSlugs } from "@/contentful/article/fetch";
import { getPageSlugs } from "@/contentful/page/fetch";
import { HOME_SLUG, pageSegments } from "./routes";

// Cache Components require at least one param at build time, even before any content exists.
const PLACEHOLDER_SLUG = "__placeholder__";

export const slugParams = (slugs: string[]) =>
    (slugs.length > 0 ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));

export const pageParams = async () => {
    const pageSlugs = await getPageSlugs();
    const slugs = new Set([HOME_SLUG, ...pageSlugs]);
    return [...slugs].map((slug) => ({ slug: pageSegments(slug) }));
};

export const articleParams = async () => {
    const slugs = await getArticleSlugs();
    return slugParams(slugs);
};
