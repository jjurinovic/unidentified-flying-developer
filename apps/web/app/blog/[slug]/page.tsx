import { PageArticle } from "@/components/page-article/PageArticle";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle, getNextArticle } from "@/contentful/article/fetch";
import { withSiteMetadata } from "@/lib/metadata";
import { articlePath, BLOG_PATH, markdownPath } from "@/lib/routes";
import { articleParams } from "@/lib/static-params";

export const generateStaticParams = articleParams;

export const generateMetadata = async ({
    params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> => {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) {
        return {};
    }

    return withSiteMetadata({
        ...article.metadata,
        alternates: { types: { "text/markdown": markdownPath(articlePath(slug)) } },
    });
};

const ArticlePage = async ({ params }: PageProps<"/blog/[slug]">) => {
    const { slug } = await params;
    const [article, next] = await Promise.all([getArticle(slug), getNextArticle(slug)]);

    if (!article) {
        notFound();
    }

    return <PageArticle {...article.content} backHref={BLOG_PATH} next={next} />;
};

export default ArticlePage;
