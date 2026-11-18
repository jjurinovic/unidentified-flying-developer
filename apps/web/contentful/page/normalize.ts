import type { HeroProps } from "@ufd/ui/hero/Hero";
import type { Metadata } from "next";
import { normalizeArticleListSettings, type ArticleListSettings } from "../article-list/normalize";
import type { ResultOf } from "../graphql";
import { normalizeHero } from "../hero/normalize";
import { normalizeSeo } from "../seo/normalize";
import { HOME_SLUG } from "@/lib/routes";
import type { PageQuery, PageSlugsQuery } from "./query";

export type BlockReference =
    | { type: "textBlock"; id: string }
    | { type: "stats"; id: string }
    | { type: "featuredProjects"; id: string }
    | { type: "callToAction"; id: string }
    | { type: "timeline"; id: string }
    | { type: "guestbook"; id: string }
    | { type: "articleList"; id: string; settings: ArticleListSettings };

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

    const blocks = (page.blocksCollection?.items ?? []).flatMap((block): BlockReference[] => {
        switch (block?.__typename) {
            case "TextBlock":
                return [{ type: "textBlock", id: block.sys.id }];
            case "Stats":
                return [{ type: "stats", id: block.sys.id }];
            case "FeaturedProjects":
                return [{ type: "featuredProjects", id: block.sys.id }];
            case "CallToAction":
                return [{ type: "callToAction", id: block.sys.id }];
            case "Timeline":
                return [{ type: "timeline", id: block.sys.id }];
            case "Guestbook":
                return [{ type: "guestbook", id: block.sys.id }];
            case "ArticleList":
                return [
                    {
                        type: "articleList",
                        id: block.sys.id,
                        settings: normalizeArticleListSettings(block),
                    },
                ];
            default:
                return [];
        }
    });

    return {
        title: page.title,
        hero: normalizeHero(page.hero),
        blocks,
        metadata: normalizeSeo(page.seo, {
            title: page.slug === HOME_SLUG ? undefined : page.title,
        }),
    };
};

export const normalizePageSlugs = (data: ResultOf<typeof PageSlugsQuery>): string[] =>
    (data.pageCollection?.items ?? []).flatMap((item) => (item?.slug ? [item.slug] : []));
