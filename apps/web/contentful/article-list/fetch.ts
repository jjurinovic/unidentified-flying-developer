import type { ArticleCardProps } from "@ufd/ui/primitives/article-card/ArticleCard";
import type { ArticleListProps } from "@ufd/ui/blocks/article-list/ArticleList";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import {
    normalizeArticleCards,
    normalizeArticleListSettings,
    type ArticleListSettings,
} from "./normalize";
import { ArticleListQuery, ArticlesQuery } from "./query";

const DEFAULT_LIMIT = 100;

export const getArticleCards = async ({
    limit,
    categoryId,
}: Pick<ArticleListSettings, "limit" | "categoryId">) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(ArticlesQuery, {
        limit: limit ?? DEFAULT_LIMIT,
        where: categoryId ? { category: { sys: { id: categoryId } } } : {},
        preview,
    });

    cacheTag(
        cacheTags.contentType("article"),
        cacheTags.contentType("category"),
        cacheTags.articleCards(),
    );
    return normalizeArticleCards(data, preview);
};

const categoriesIn = (articles: ArticleCardProps[]) => [
    ...new Map(
        articles.flatMap((article) =>
            article.category ? [[article.category.slug, article.category] as const] : [],
        ),
    ).values(),
];

export const getArticleListSettings = async (id: string) => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(ArticleListQuery, { id, preview });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeArticleListSettings(data, preview);
};

export const getArticleList = async (id: string): Promise<ArticleListProps | null> => {
    const settings = await getArticleListSettings(id);

    if (!settings) {
        return null;
    }

    const articles = await getArticleCards({
        limit: settings.limit,
        categoryId: settings.categoryId,
    });
    const showFilter = settings.showCategoryFilter && !settings.categoryId;

    return {
        title: settings.title,
        inspect: settings.inspect,
        articles,
        filters: showFilter ? categoriesIn(articles) : undefined,
        pageSize: settings.pageSize,
    };
};
