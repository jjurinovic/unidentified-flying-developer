import { Block } from "@/blocks/Block";
import { PageDefault } from "@/components/page-default/PageDefault";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageEntry } from "@/contentful/page/fetch";
import { withSiteMetadata } from "@/lib/metadata";
import { markdownPath, pagePath, pageSlugFromSegments } from "@/lib/routes";
import { pageParams } from "@/lib/static-params";

type Props = PageProps<"/[[...slug]]">;

export const generateStaticParams = pageParams;

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const { slug: segments } = await params;
    const slug = pageSlugFromSegments(segments);

    if (!slug) {
        return {};
    }
    const page = await getPageEntry(slug);

    if (!page) {
        return {};
    }

    return withSiteMetadata({
        ...page.metadata,
        alternates: { types: { "text/markdown": markdownPath(pagePath(slug)) } },
    });
};

const ContentPage = async ({ params }: Props) => {
    const { slug: segments } = await params;
    const slug = pageSlugFromSegments(segments);

    if (!slug) {
        notFound();
    }
    const page = await getPageEntry(slug);

    if (!page) {
        notFound();
    }

    return (
        <PageDefault title={page.title} hero={page.hero}>
            {page.blocks.map((block) => (
                <Block key={block.id} {...block} />
            ))}
        </PageDefault>
    );
};

export default ContentPage;
