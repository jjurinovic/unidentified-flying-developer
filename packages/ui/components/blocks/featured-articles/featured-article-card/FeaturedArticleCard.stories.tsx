import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ufoImage } from "../../../../.storybook/fixtures";
import { FeaturedArticleCard } from "./FeaturedArticleCard";

const meta = {
    title: "Blocks/FeaturedArticles/FeaturedArticleCard",
    component: FeaturedArticleCard,
    args: {
        title: "Abducted by a race condition",
        href: "/blog/abducted-by-a-race-condition",
        teaser: "Two requests left at 03:14. Only one came back.",
        image: ufoImage,
        category: { name: "Close encounters", slug: "close-encounters" },
        publishedAt: "2026-06-12",
        sizes: "360px",
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 360 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof FeaturedArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImage: Story = { args: { image: undefined } };

export const WithoutMeta: Story = { args: { category: undefined, publishedAt: undefined } };
