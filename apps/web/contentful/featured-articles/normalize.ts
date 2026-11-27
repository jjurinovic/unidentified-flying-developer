import type { FeaturedArticlesProps } from "@ufd/ui/blocks/featured-articles/FeaturedArticles";
import type { ResultOf } from "../graphql";
import { normalizeFocalImage } from "../shared/image";
import { articlePath } from "@/lib/routes";
import { inspectFields } from "../shared/inspect";
import type { FeaturedArticlesQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownLink, markdownList } from "../shared/markdown";

export const normalizeFeaturedArticles = (
    data: ResultOf<typeof FeaturedArticlesQuery>,
    preview: boolean,
): FeaturedArticlesProps | null => {
    const featuredArticles = data.featuredArticles;

    if (!featuredArticles) {
        return null;
    }

    return {
        title: featuredArticles.title ?? undefined,
        inspect: inspectFields(preview, featuredArticles.sys.id, { title: "title" }),
        articles: (featuredArticles.articlesCollection?.items ?? []).flatMap((article) =>
            article?.title && article.slug
                ? [
                      {
                          title: article.title,
                          href: articlePath(article.slug),
                          teaser: article.teaser ?? undefined,
                          image: normalizeFocalImage(article.cover),
                          publishedAt: article.publishedAt ?? undefined,
                          category:
                              article.category?.name && article.category.slug
                                  ? { name: article.category.name, slug: article.category.slug }
                                  : undefined,
                          inspect: inspectFields(preview, article.sys.id, {
                              title: "title",
                              teaser: "teaser",
                              image: "cover",
                              publishedAt: "publishedAt",
                              category: "category",
                          }),
                      },
                  ]
                : [],
        ),
    };
};

export const featuredArticlesToMarkdown = ({ title, articles }: FeaturedArticlesProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        markdownList(
            articles.map(({ title: articleTitle, href, teaser }) =>
                [markdownLink(articleTitle, href), teaser].filter(Boolean).join(": "),
            ),
        ),
    );
