import { getContentIndex } from "@/contentful/content-index/fetch";
import { HOME_SLUG, pageSegments } from "./routes";

// Cache Components require at least one param at build time, even before any content exists.
const PLACEHOLDER_SLUG = "__placeholder__";

export const slugParams = (slugs: string[]) =>
    (slugs.length > 0 ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));

export const pageParams = async () => {
    const { pages } = await getContentIndex();
    const slugs = new Set([HOME_SLUG, ...pages.map((page) => page.slug)]);
    return [...slugs].map((slug) => ({ slug: pageSegments(slug) }));
};

export const articleParams = async () => {
    const { articles } = await getContentIndex();
    return slugParams(articles.map((article) => article.slug));
};

export const missionParams = async () => {
    const { missions } = await getContentIndex();
    return slugParams(missions.map((mission) => mission.slug));
};
