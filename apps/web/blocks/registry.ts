import type { PageBlockTypename } from "@/contentful/page/normalize";
import { ArticleListBlock } from "./article-list/ArticleListBlock";
import { AskTheAlienBlock } from "./ask-the-alien/AskTheAlienBlock";
import { CallToActionBlock } from "./call-to-action/CallToActionBlock";
import { FeaturedArticlesBlock } from "./featured-articles/FeaturedArticlesBlock";
import { StatsBlock } from "./stats/StatsBlock";
import { TextBlockBlock } from "./text-block/TextBlockBlock";
import { TimelineBlock } from "./timeline/TimelineBlock";
import type { BlockComponent } from "./types";

export const blockComponents = {
    ArticleList: ArticleListBlock,
    AskTheAlien: AskTheAlienBlock,
    CallToAction: CallToActionBlock,
    FeaturedArticles: FeaturedArticlesBlock,
    Stats: StatsBlock,
    TextBlock: TextBlockBlock,
    Timeline: TimelineBlock,
} satisfies Record<PageBlockTypename, BlockComponent>;
