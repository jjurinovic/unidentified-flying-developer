import type { HeroProps } from "@ufd/ui/blocks/hero/Hero";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { heroToMarkdown, normalizeHero } from "../hero/normalize";
import { normalizeSeo } from "../seo/normalize";
import { HOME_SLUG } from "@/lib/routes";
import type { PageQuery, PageSlugsQuery } from "./query";
import { markdownBlocks, markdownHeading } from "../shared/markdown";

type PageItem = NonNullable<
    NonNullable<ResultOf<typeof PageQuery>["pageCollection"]>["items"][number]
>;
type PageBlockItem = NonNullable<NonNullable<PageItem["blocksCollection"]>["items"][number]>;

export type PageBlockTypename = PageBlockItem["__typename"];

export interface BlockReference {
    typename: PageBlockTypename;
    id: string;
}

export interface PageEntry {
    title: string;
    hero?: HeroProps;
    blocks: BlockReference[];
    metadata: Metadata;
}

export const normalizePage = (data: ResultOf<typeof PageQuery>): PageEntry | null => {
    const page = data.pageCollection?.items[0];
    if (!page?.title) {
        return null;
    }

    return {
        title: page.title,
        hero: normalizeHero(page.hero),
        blocks: (page.blocksCollection?.items ?? []).flatMap((block) =>
            block ? [{ typename: block.__typename, id: block.sys.id }] : [],
        ),
        metadata: normalizeSeo(page.seo, {
            title: page.slug === HOME_SLUG ? undefined : page.title,
        }),
    };
};

export const normalizePageSlugs = (data: ResultOf<typeof PageSlugsQuery>): string[] =>
    (data.pageCollection?.items ?? []).flatMap((item) => (item?.slug ? [item.slug] : []));

export const pageToMarkdown = ({ title, hero }: PageEntry, blocks: string[]): string =>
    markdownBlocks(hero ? heroToMarkdown(hero) : markdownHeading(1, title), ...blocks);
