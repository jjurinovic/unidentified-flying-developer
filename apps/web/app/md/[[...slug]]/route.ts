import { blocksToMarkdown } from "@/blocks/markdown";
import { getPageEntry } from "@/contentful/page/fetch";
import { pageToMarkdown } from "@/contentful/page/normalize";
import { markdownNotFound, markdownResponse } from "@/lib/markdown-response";
import { pageSlugFromSegments } from "@/lib/routes";
import { pageParams } from "@/lib/static-params";

export const generateStaticParams = pageParams;

export const GET = async (_request: Request, { params }: RouteContext<"/md/[[...slug]]">) => {
    const { slug: segments } = await params;
    const slug = pageSlugFromSegments(segments);

    if (!slug) {
        return markdownNotFound();
    }
    const page = await getPageEntry(slug);

    if (!page) {
        return markdownNotFound();
    }

    const blocks = await blocksToMarkdown(page.blocks);
    return markdownResponse(pageToMarkdown(page, blocks));
};
