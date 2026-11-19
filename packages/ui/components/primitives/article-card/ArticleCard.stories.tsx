import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { articleCards } from "../../../.storybook/fixtures";
import { ArticleCard } from "./ArticleCard";

const [withImage, withoutImage] = articleCards;

const meta = {
    title: "Primitives/ArticleCard",
    component: ArticleCard,
    args: withImage,
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 360 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImage: Story = { args: withoutImage };
