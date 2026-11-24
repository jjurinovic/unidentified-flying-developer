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
import { getMissionMap } from "@/contentful/mission-map/fetch";
import { missionMapToMarkdown } from "@/contentful/mission-map/normalize";
import type { BlockReference, PageBlockTypename } from "@/contentful/page/normalize";
import { getStats } from "@/contentful/stats/fetch";
import { statsToMarkdown } from "@/contentful/stats/normalize";
import { getTextBlock } from "@/contentful/text-block/fetch";
import { textBlockToMarkdown } from "@/contentful/text-block/normalize";
import { getTimeline } from "@/contentful/timeline/fetch";
import { timelineToMarkdown } from "@/contentful/timeline/normalize";
import type { BlockMarkdown } from "./types";

const markdownOf = async <Props>(
    data: Promise<Props | null>,
    toMarkdown: (props: Props) => string,
): Promise<string> => {
    const props = await data;
    return props ? toMarkdown(props) : "";
};

export const blockMarkdown = {
    ArticleList: (id) => markdownOf(getArticleList(id), articleListToMarkdown),
    AskTheAlien: (id) => markdownOf(getAskTheAlien(id), askTheAlienToMarkdown),
    CallToAction: (id) => markdownOf(getCallToAction(id), callToActionToMarkdown),
    Faq: (id) => markdownOf(getFaq(id), faqToMarkdown),
    FeaturedArticles: (id) => markdownOf(getFeaturedArticles(id), featuredArticlesToMarkdown),
    MissionMap: (id) => markdownOf(getMissionMap(id), missionMapToMarkdown),
    Stats: (id) => markdownOf(getStats(id), statsToMarkdown),
    TextBlock: (id) => markdownOf(getTextBlock(id), textBlockToMarkdown),
    Timeline: (id) => markdownOf(getTimeline(id), timelineToMarkdown),
} satisfies Record<PageBlockTypename, BlockMarkdown>;

export const blocksToMarkdown = (blocks: BlockReference[]): Promise<string[]> =>
    Promise.all(blocks.map(({ typename, id }) => blockMarkdown[typename](id)));
