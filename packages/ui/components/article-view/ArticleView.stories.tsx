import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { richTextContent, ufoImage } from "../../.storybook/fixtures";
import { ArticleView } from "./ArticleView";

const meta = {
    title: "Views/ArticleView",
    component: ArticleView,
    parameters: { layout: "fullscreen" },
    args: {
        title: "Crop circles in the backlog",
        teaser: "Mysterious patterns appeared in Jira overnight. Nobody admits to creating them.",
        publishedAt: "2026-10-31T00:00:00.000Z",
        author: "The Developer",
        category: "Sightings",
        coverImage: ufoImage,
        content: richTextContent,
    },
} satisfies Meta<typeof ArticleView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = {
    args: {
        teaser: undefined,
        author: undefined,
        category: undefined,
        coverImage: undefined,
    },
};
