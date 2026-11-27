import type { PageArticleProps } from "@/components/page-article/PageArticle";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { normalizeFocalImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { normalizeRichText } from "../shared/rich-text";
import { articlePath } from "@/lib/routes";
import type { ArticleOrderQuery, ArticleQuery } from "./query";
import {
    markdownBlocks,
    markdownDate,
    markdownHeading,
    markdownImage,
    markdownMeta,
    richTextToMarkdown,
} from "../shared/markdown";

export interface ArticleLink {
    title: string;
    href: string;
}

export interface Article {
    content: PageArticleProps;
    metadata: Metadata;
}

export const normalizeArticle = (
    data: ResultOf<typeof ArticleQuery>,
    preview: boolean,
): Article | null => {
    const article = data.articleCollection?.items[0];

    if (!article?.title) {
        return null;
    }

    const coverImage = normalizeFocalImage(article.cover);
    const seo = normalizeSeo(article.seo, {
        title: article.title,
        description: article.teaser,
        image: coverImage,
    });

    return {
        content: {
            title: article.title,
            teaser: article.teaser ?? undefined,
            publishedAt: article.publishedAt ?? undefined,
            author: article.author?.name ?? undefined,
            category: article.category?.name ?? undefined,
            tags: (article.tags ?? []).flatMap((tag) => (tag ? [tag] : [])),
            coverImage,
            content: normalizeRichText(article.body),
            inspect: inspectFields(preview, article.sys.id, {
                title: "title",
                teaser: "teaser",
                publishedAt: "publishedAt",
                author: "author",
                category: "category",
                tags: "tags",
                coverImage: "cover",
                content: "body",
            }),
        },
        metadata: {
            ...seo,
            openGraph: {
                ...seo.openGraph,
                type: "article",
                publishedTime: article.publishedAt ?? undefined,
            },
        },
    };
};

export const normalizeNextArticle = (
    data: ResultOf<typeof ArticleOrderQuery>,
    slug: string,
): ArticleLink | undefined => {
    const articles = (data.articleCollection?.items ?? []).flatMap((article) =>
        article?.title && article.slug ? [{ title: article.title, slug: article.slug }] : [],
    );
    const index = articles.findIndex((article) => article.slug === slug);
    const next = articles[(index + 1) % articles.length];

    if (index < 0 || articles.length < 2 || !next) {
        return undefined;
    }

    return { title: next.title, href: articlePath(next.slug) };
};

export const articleToMarkdown = ({
    title,
    teaser,
    publishedAt,
    author,
    category,
    coverImage,
    content,
}: PageArticleProps): string => {
    const meta = markdownMeta(markdownDate(publishedAt), author, category);
    return markdownBlocks(
        markdownHeading(1, title),
        meta && `_${meta}_`,
        teaser && `> ${teaser}`,
        coverImage && markdownImage(coverImage),
        richTextToMarkdown(content),
    );
};
