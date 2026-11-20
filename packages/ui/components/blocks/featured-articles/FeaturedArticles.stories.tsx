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
                tags: ["Postgres", "Contentful", "Edge"],
            },
            {
                title: "Abducted by a race condition",
                href: "/blog/abducted-by-a-race-condition",
                teaser: "Two requests left at 03:14. Only one came back.",
                image: ufoImage,
                tags: ["Node", "GraphQL"],
            },
            {
                title: "Crop circles in the backlog",
                href: "/blog/crop-circles-in-the-backlog",
                teaser: "The tickets arranged themselves in suspiciously perfect geometry.",
                tags: ["React", "Storybook"],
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
