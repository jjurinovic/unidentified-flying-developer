import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeArticle, normalizeArticleSlugs } from "./normalize";
import { ArticleQuery, ArticleSlugsQuery } from "./query";

const SLUGS_LIMIT = 1000;

export const getArticle = async (slug: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(ArticleQuery, { slug, preview });

    cacheTag(cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeArticle(data);
};

export const getArticleSlugs = async () => {
    "use cache";
    cacheLife("max");
    cacheTag(cacheTags.contentType("article"));

    const preview = await isPreview();
    const data = await queryContentful(ArticleSlugsQuery, {
        limit: SLUGS_LIMIT,
        preview,
    });

    return normalizeArticleSlugs(data);
};
