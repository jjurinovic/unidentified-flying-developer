import type { PageBlockTypename } from "@/contentful/page/normalize";
import { ArticleListBlock } from "./article-list/ArticleListBlock";
import { CallToActionBlock } from "./call-to-action/CallToActionBlock";
import { FeaturedProjectsBlock } from "./featured-projects/FeaturedProjectsBlock";
import { GuestbookBlock } from "./guestbook/GuestbookBlock";
import { StatsBlock } from "./stats/StatsBlock";
import { TextBlockBlock } from "./text-block/TextBlockBlock";
import { TimelineBlock } from "./timeline/TimelineBlock";
import type { BlockComponent } from "./types";

export const blockComponents = {
    ArticleList: ArticleListBlock,
    CallToAction: CallToActionBlock,
    FeaturedProjects: FeaturedProjectsBlock,
    Guestbook: GuestbookBlock,
    Stats: StatsBlock,
    TextBlock: TextBlockBlock,
    Timeline: TimelineBlock,
} satisfies Record<PageBlockTypename, BlockComponent>;
