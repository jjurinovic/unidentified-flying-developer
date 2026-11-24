import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeArticle } from "./normalize";
import { ArticleQuery } from "./query";

export const getArticle = async (slug: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(ArticleQuery, { slug, preview });

    cacheTag(cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeArticle(data, preview);
};
