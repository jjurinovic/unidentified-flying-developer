import { getArticleList } from "@/contentful/article-list/fetch";
import { articleListToMarkdown } from "@/contentful/article-list/normalize";
import { getAskTheAlien } from "@/contentful/ask-the-alien/fetch";
import { askTheAlienToMarkdown } from "@/contentful/ask-the-alien/normalize";
import { getCallToAction } from "@/contentful/call-to-action/fetch";
import { callToActionToMarkdown } from "@/contentful/call-to-action/normalize";
import { getFaq } from "@/contentful/faq/fetch";
import { faqToMarkdown } from "@/contentful/faq/normalize";
import { getFeaturedArticles } from "@/contentful/featured-articles/fetch";
import { featuredArticlesToMarkdown } from "@/contentful/featured-articles/normalize";
import type { BlockReference, PageBlockTypename } from "@/contentful/page/normalize";
import { getStats } from "@/contentful/stats/fetch";
import { statsToMarkdown } from "@/contentful/stats/normalize";
import { getTextBlock } from "@/contentful/text-block/fetch";
import { textBlockToMarkdown } from "@/contentful/text-block/normalize";
import { getTimeline } from "@/contentful/timeline/fetch";
import { timelineToMarkdown } from "@/contentful/timeline/normalize";
import type { BlockMarkdown } from "./types";

export const blockMarkdown = {
    ArticleList: async (id) => {
        const articleList = await getArticleList(id);
        return articleList ? articleListToMarkdown(articleList) : "";
    },
    AskTheAlien: async (id) => askTheAlienToMarkdown(await getAskTheAlien(id)),
    CallToAction: async (id) => {
        const callToAction = await getCallToAction(id);
        return callToAction ? callToActionToMarkdown(callToAction) : "";
    },
    Faq: async (id) => faqToMarkdown(await getFaq(id)),
    FeaturedArticles: async (id) => featuredArticlesToMarkdown(await getFeaturedArticles(id)),
    Stats: async (id) => statsToMarkdown(await getStats(id)),
    TextBlock: async (id) => textBlockToMarkdown(await getTextBlock(id)),
    Timeline: async (id) => timelineToMarkdown(await getTimeline(id)),
} satisfies Record<PageBlockTypename, BlockMarkdown>;

export const blocksToMarkdown = (blocks: BlockReference[]): Promise<string[]> =>
    Promise.all(blocks.map(({ typename, id }) => blockMarkdown[typename](id)));
