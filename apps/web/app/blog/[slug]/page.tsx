import { PageArticle } from "@/components/page-article/PageArticle";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle } from "@/contentful/article/fetch";
import { articlePath, markdownPath } from "@/lib/routes";
import { articleParams } from "@/lib/static-params";

export const instant = false;

export const generateStaticParams = articleParams;

export const generateMetadata = async ({
    params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> => {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) {
        return {};
    }

    return {
        ...article.metadata,
        alternates: { types: { "text/markdown": markdownPath(articlePath(slug)) } },
    };
};

const ArticlePage = async ({ params }: PageProps<"/blog/[slug]">) => {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) {
        notFound();
    }

    return <PageArticle {...article.content} />;
};

export default ArticlePage;
