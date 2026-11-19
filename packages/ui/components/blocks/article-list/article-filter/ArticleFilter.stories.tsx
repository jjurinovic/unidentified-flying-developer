import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { articleCards, categoryFilters } from "../../../../.storybook/fixtures";
import { ArticleFilter } from "./ArticleFilter";

const meta = {
    title: "Blocks/ArticleList/ArticleFilter",
    component: ArticleFilter,
    args: { articles: articleCards, filters: categoryFilters },
} satisfies Meta<typeof ArticleFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
