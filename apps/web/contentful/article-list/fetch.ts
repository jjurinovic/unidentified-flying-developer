import type { ArticleListProps } from "@ufd/ui/article-list/ArticleList";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeArticleCards, type ArticleListSettings } from "./normalize";
import { ArticlesQuery } from "./query";

const DEFAULT_LIMIT = 100;

export const getArticleCards = async ({
    limit,
    categoryId,
}: Omit<ArticleListSettings, "title">) => {
    "use cache";
    cacheLife("max");

    const data = await queryContentful(ArticlesQuery, {
        limit: limit ?? DEFAULT_LIMIT,
        where: categoryId ? { category: { sys: { id: categoryId } } } : {},
        preview: await isPreview(),
    });

    cacheTag(cacheTags.contentType("article"), ...entryTagsIn(data));
    return normalizeArticleCards(data);
};

export const getArticleList = async (settings: ArticleListSettings): Promise<ArticleListProps> => ({
    title: settings.title,
    articles: await getArticleCards({ limit: settings.limit, categoryId: settings.categoryId }),
});
