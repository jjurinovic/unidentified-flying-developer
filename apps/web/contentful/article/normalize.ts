import type { PageArticleProps } from "@/components/page-article/PageArticle";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { normalizeFocalImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { normalizeRichText } from "../shared/rich-text";
import type { ArticleQuery } from "./query";
import {
    markdownBlocks,
    markdownDate,
    markdownHeading,
    markdownImage,
    markdownMeta,
    richTextToMarkdown,
} from "../shared/markdown";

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

    return {
        content: {
            title: article.title,
            teaser: article.teaser ?? undefined,
            publishedAt: article.publishedAt ?? undefined,
            author: article.author?.name ?? undefined,
            category: article.category?.name ?? undefined,
            coverImage: normalizeFocalImage(article.cover),
            content: normalizeRichText(article.body),
            inspect: inspectFields(preview, article.sys.id, {
                title: "title",
                teaser: "teaser",
                publishedAt: "publishedAt",
                author: "author",
                category: "category",
                coverImage: "cover",
                content: "body",
            }),
        },
        metadata: normalizeSeo(article.seo, {
            title: article.title,
            description: article.teaser,
        }),
    };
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
