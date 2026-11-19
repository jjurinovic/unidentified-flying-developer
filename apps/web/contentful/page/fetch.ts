import type { PageBlock, PageDefaultProps } from "@/components/page-default/PageDefault";
import { cacheLife, cacheTag } from "next/cache";
import { getArticleList } from "../article-list/fetch";
import { getCallToAction } from "../call-to-action/fetch";
import { getFeaturedProjects } from "../featured-projects/fetch";
import { submitSighting } from "../guestbook/actions";
import { getGuestbook } from "../guestbook/fetch";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { getStats } from "../stats/fetch";
import { getTextBlock } from "../text-block/fetch";
import { getTimeline } from "../timeline/fetch";
import { normalizePage, normalizePageSlugs, type BlockReference } from "./normalize";
import { PageQuery, PageSlugsQuery } from "./query";

const BLOCKS_LIMIT = 20;
const SLUGS_LIMIT = 1000;

export const getPageEntry = async (slug: string) => {
    "use cache";
    cacheLife("max");

    const data = await queryContentful(PageQuery, {
        slug,
        blocksLimit: BLOCKS_LIMIT,
        preview: await isPreview(),
    });

    cacheTag(cacheTags.contentType("page"), ...entryTagsIn(data));
    return normalizePage(data);
};

export const getPage = async (slug: string): Promise<PageDefaultProps | null> => {
    const page = await getPageEntry(slug);
    if (!page) {
        return null;
    }

    return {
        title: page.title,
        hero: page.hero,
        blocks: (await Promise.all(page.blocks.map(resolveBlock))).filter(
            (block): block is PageBlock => block !== null,
        ),
    };
};

const resolveBlock = async (block: BlockReference): Promise<PageBlock | null> => {
    switch (block.type) {
        case "textBlock":
            return { type: "textBlock", id: block.id, ...(await getTextBlock(block.id)) };
        case "stats":
            return { type: "stats", id: block.id, ...(await getStats(block.id)) };
        case "featuredProjects":
            return {
                type: "featuredProjects",
                id: block.id,
                ...(await getFeaturedProjects(block.id)),
            };
        case "callToAction": {
            const callToAction = await getCallToAction(block.id);
            return callToAction && { type: "callToAction", id: block.id, ...callToAction };
        }
        case "timeline":
            return { type: "timeline", id: block.id, ...(await getTimeline(block.id)) };
        case "guestbook":
            return {
                type: "guestbook",
                id: block.id,
                action: submitSighting,
                ...(await getGuestbook(block.id)),
            };
        case "articleList":
            return { type: "articleList", id: block.id, ...(await getArticleList(block.settings)) };
    }
};

export const getPageSlugs = async () => {
    "use cache";
    cacheLife("max");
    cacheTag(cacheTags.contentType("page"));

    const data = await queryContentful(PageSlugsQuery, {
        limit: SLUGS_LIMIT,
        preview: await isPreview(),
    });

    return normalizePageSlugs(data);
};
