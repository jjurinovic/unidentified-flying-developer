import type { FeaturedArticlesProps } from "@ufd/ui/blocks/featured-articles/FeaturedArticles";
import type { ResultOf } from "../graphql";
import { normalizeFocalImage } from "../shared/image";
import { articlePath } from "@/lib/routes";
import type { FeaturedArticlesQuery } from "./query";

export const normalizeFeaturedArticles = (
    data: ResultOf<typeof FeaturedArticlesQuery>,
): FeaturedArticlesProps => ({
    title: data.featuredArticles?.title ?? undefined,
    articles: (data.featuredArticles?.articlesCollection?.items ?? []).flatMap((article) =>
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
});
