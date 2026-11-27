import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ufoImage } from "../../../.storybook/fixtures";
import { FeaturedArticles } from "./FeaturedArticles";

const meta = {
    title: "Blocks/FeaturedArticles",
    component: FeaturedArticles,
    args: {
        title: "Evidence",
        articles: [
            {
                title: "Debrief: we migrated the database during a meteor shower",
                href: "/blog/database-meteor-shower",
                teaser: "Nobody noticed the downtime. Everybody noticed the sky.",
                image: { ...ufoImage, focalPoint: { x: 60, y: 40 } },
                category: { name: "Debriefs", slug: "debriefs" },
                publishedAt: "2026-07-30",
            },
            {
                title: "Abducted by a race condition",
                href: "/blog/abducted-by-a-race-condition",
                teaser: "Two requests left at 03:14. Only one came back.",
                image: ufoImage,
                category: { name: "Close encounters", slug: "close-encounters" },
                publishedAt: "2026-06-12",
            },
            {
                title: "Crop circles in the backlog",
                href: "/blog/crop-circles-in-the-backlog",
                teaser: "The tickets arranged themselves in suspiciously perfect geometry.",
                category: { name: "Field notes", slug: "field-notes" },
                publishedAt: "2026-05-04",
            },
        ],
    },
} satisfies Meta<typeof FeaturedArticles>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoArticles: Story = {
    args: { articles: meta.args.articles.slice(0, 2) },
};

export const OneArticle: Story = {
    args: { articles: meta.args.articles.slice(0, 1) },
};
