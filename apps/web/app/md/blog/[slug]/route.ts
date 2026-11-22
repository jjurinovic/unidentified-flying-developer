import { getArticle } from "@/contentful/article/fetch";
import { articleToMarkdown } from "@/contentful/article/normalize";
import { markdownNotFound, markdownResponse } from "@/lib/markdown-response";
import { articleParams } from "@/lib/static-params";

export const generateStaticParams = articleParams;

export const GET = async (_request: Request, { params }: RouteContext<"/md/blog/[slug]">) => {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) {
        return markdownNotFound();
    }

    return markdownResponse(articleToMarkdown(article.content));
};
