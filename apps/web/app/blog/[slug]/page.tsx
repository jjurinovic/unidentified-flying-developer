import { PageArticle } from "@/components/page-article/PageArticle";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle, getArticleSlugs } from "@/contentful/article/fetch";
import { slugParams } from "@/lib/static-params";

export const instant = false;

export const generateStaticParams = async () => slugParams(await getArticleSlugs());

export const generateMetadata = async ({
    params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> => {
    const { slug } = await params;
    return (await getArticle(slug))?.metadata ?? {};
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
