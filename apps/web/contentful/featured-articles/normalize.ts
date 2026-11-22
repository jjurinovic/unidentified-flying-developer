import type { FeaturedArticlesProps } from "@ufd/ui/blocks/featured-articles/FeaturedArticles";
import type { ResultOf } from "../graphql";
import { normalizeFocalImage } from "../shared/image";
import { articlePath } from "@/lib/routes";
import type { FeaturedArticlesQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownLink, markdownList } from "../shared/markdown";

export const normalizeFeaturedArticles = (
    data: ResultOf<typeof FeaturedArticlesQuery>,
): FeaturedArticlesProps | null => {
    const featuredArticles = data.featuredArticles;

    if (!featuredArticles) {
        return null;
    }

    return {
        title: featuredArticles.title ?? undefined,
        articles: (featuredArticles.articlesCollection?.items ?? []).flatMap((article) =>
            article?.title && article.slug
                ? [
                      {
                          title: article.title,
                          href: articlePath(article.slug),
                          teaser: article.teaser ?? undefined,
                          image: normalizeFocalImage(article.cover),
                          tags: (article.tags ?? []).flatMap((tag) => (tag ? [tag] : [])),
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
