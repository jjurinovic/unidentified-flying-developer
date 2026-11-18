import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { articleCards } from "../../.storybook/fixtures";
import { ArticleList } from "./ArticleList";

const meta = {
    title: "Blocks/ArticleList",
    component: ArticleList,
    args: { title: "Latest sightings", articles: articleCards },
} satisfies Meta<typeof ArticleList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { articles: [] } };
