import type { ArticleCardProps } from "@ufd/ui/primitives/article-card/ArticleCard";
import { readFragment, type ResultOf } from "../graphql";
import { normalizeFocalImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { articlePath } from "@/lib/routes";
import {
    ArticleCardFragment,
    ArticleListFragment,
    type ArticleListQuery,
    type ArticlesQuery,
} from "./query";
import type { ArticleListProps } from "@ufd/ui/blocks/article-list/ArticleList";
import type { Inspect } from "@ufd/ui/utils/inspect";
import {
    markdownBlocks,
    markdownDate,
    markdownHeading,
    markdownLink,
    markdownList,
    markdownMeta,
} from "../shared/markdown";

export interface ArticleListSettings {
    title?: string;
    limit?: number;
    pageSize?: number;
    categoryId?: string;
    showCategoryFilter: boolean;
    inspect?: Inspect<"title">;
}

export const normalizeArticleListSettings = (
    data: ResultOf<typeof ArticleListQuery>,
    preview: boolean,
): ArticleListSettings | null => {
    const block = readFragment(ArticleListFragment, data.articleList);

    if (!block) {
        return null;
    }

    return {
        title: block.title ?? undefined,
        limit: block.limit ?? undefined,
        pageSize: block.pageSize ?? undefined,
        categoryId: block.category?.sys.id,
        showCategoryFilter: Boolean(block.showCategoryFilter),
        inspect: inspectFields(preview, block.sys.id, { title: "title" }),
    };
};

export const normalizeArticleCards = (
    data: ResultOf<typeof ArticlesQuery>,
    preview: boolean,
): ArticleCardProps[] =>
    (data.articleCollection?.items ?? []).flatMap((item) => {
        const article = readFragment(ArticleCardFragment, item);

        if (!article?.title || !article.slug) {
            return [];
        }

        return [
            {
                title: article.title,
                href: articlePath(article.slug),
                teaser: article.teaser ?? undefined,
                publishedAt: article.publishedAt ?? undefined,
                image: normalizeFocalImage(article.cover),
                category:
                    article.category?.name && article.category.slug
                        ? { name: article.category.name, slug: article.category.slug }
                        : undefined,
                inspect: inspectFields(preview, article.sys.id, {
                    title: "title",
                    teaser: "teaser",
                    publishedAt: "publishedAt",
                    image: "cover",
                    category: "category",
                }),
            },
        ];
    });

export const articleListToMarkdown = ({ title, articles }: ArticleListProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        markdownList(
            articles.map(({ title: articleTitle, href, teaser, publishedAt, category }) => {
                const meta = markdownMeta(markdownDate(publishedAt), category?.name);
                return [markdownLink(articleTitle, href) + (meta ? ` (${meta})` : ""), teaser]
                    .filter(Boolean)
                    .join(": ");
            }),
        ),
    );
