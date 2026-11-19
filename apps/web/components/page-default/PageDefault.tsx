import { ArticleList, type ArticleListProps } from "@ufd/ui/article-list/ArticleList";
import { CallToAction, type CallToActionProps } from "@ufd/ui/call-to-action/CallToAction";
import {
    FeaturedProjects,
    type FeaturedProjectsProps,
} from "@ufd/ui/featured-projects/FeaturedProjects";
import { Guestbook, type GuestbookProps } from "@ufd/ui/guestbook/Guestbook";
import { Hero, type HeroProps } from "@ufd/ui/hero/Hero";
import { Stats, type StatsProps } from "@ufd/ui/stats/Stats";
import { TextBlock, type TextBlockProps } from "@ufd/ui/text-block/TextBlock";
import { Timeline, type TimelineProps } from "@ufd/ui/timeline/Timeline";
import styles from "./PageDefault.module.scss";

export type PageBlock =
    | ({ type: "textBlock"; id: string } & TextBlockProps)
    | ({ type: "stats"; id: string } & StatsProps)
    | ({ type: "featuredProjects"; id: string } & FeaturedProjectsProps)
    | ({ type: "callToAction"; id: string } & CallToActionProps)
    | ({ type: "timeline"; id: string } & TimelineProps)
    | ({ type: "guestbook"; id: string } & GuestbookProps)
    | ({ type: "articleList"; id: string } & ArticleListProps);

export interface PageDefaultProps {
    title: string;
    hero?: HeroProps;
    blocks: PageBlock[];
}

export const PageDefault = ({ title, hero, blocks }: PageDefaultProps) => (
    <main className={styles.page}>
        {hero && <Hero {...hero} />}
        <div className={hero ? styles.content : styles.contentBelowHeader}>
            {!hero && <h1 className={styles.title}>{title}</h1>}
            {blocks.map((block) => {
                switch (block.type) {
                    case "textBlock":
                        return <TextBlock key={block.id} {...block} />;
                    case "stats":
                        return <Stats key={block.id} {...block} />;
                    case "featuredProjects":
                        return <FeaturedProjects key={block.id} {...block} />;
                    case "callToAction":
                        return <CallToAction key={block.id} {...block} />;
                    case "timeline":
                        return <Timeline key={block.id} {...block} />;
                    case "guestbook":
                        return <Guestbook key={block.id} {...block} />;
                    case "articleList":
                        return <ArticleList key={block.id} {...block} />;
                }
            })}
        </div>
    </main>
);
