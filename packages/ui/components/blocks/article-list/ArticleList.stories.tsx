import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { articleCards, categoryFilters } from "../../../.storybook/fixtures";
import { ArticleList } from "./ArticleList";

const meta = {
    title: "Blocks/ArticleList",
    component: ArticleList,
    args: { title: "Latest sightings", articles: articleCards },
} satisfies Meta<typeof ArticleList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCategoryFilter: Story = { args: { title: undefined, filters: categoryFilters } };

export const WithShowMore: Story = {
    args: { title: undefined, filters: categoryFilters, pageSize: 2 },
};

export const Empty: Story = { args: { articles: [] } };
