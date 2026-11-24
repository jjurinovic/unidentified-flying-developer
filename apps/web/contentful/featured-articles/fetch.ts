import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeFeaturedArticles } from "./normalize";
import { FeaturedArticlesQuery } from "./query";

const ARTICLES_LIMIT = 3;

export const getFeaturedArticles = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(FeaturedArticlesQuery, {
        id,
        articlesLimit: ARTICLES_LIMIT,
        preview,
    });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeFeaturedArticles(data, preview);
};
