import { Block } from "@/blocks/Block";
import { PageDefault } from "@/components/page-default/PageDefault";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageEntry, getPageSlugs } from "@/contentful/page/fetch";
import { HOME_SLUG, pageSegments, pageSlugFromSegments } from "@/lib/routes";

type Props = PageProps<"/[[...slug]]">;

export const instant = false;

export const generateStaticParams = async () => {
    const slugs = new Set([HOME_SLUG, ...(await getPageSlugs())]);
    return [...slugs].map((slug) => ({ slug: pageSegments(slug) }));
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const slug = pageSlugFromSegments((await params).slug);
    return (slug && (await getPageEntry(slug))?.metadata) || {};
};

const ContentPage = async ({ params }: Props) => {
    const slug = pageSlugFromSegments((await params).slug);
    const page = slug && (await getPageEntry(slug));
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
