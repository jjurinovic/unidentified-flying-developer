import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { alienImage, richTextContent } from "../../../.storybook/fixtures";
import { TextBlock } from "./TextBlock";

const meta = {
    title: "Blocks/TextBlock",
    component: TextBlock,
    args: { content: richTextContent },
} satisfies Meta<typeof TextBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTitle: Story = { args: { title: "The case so far" } };

export const WithPhoto: Story = {
    args: {
        title: "The case so far",
        image: alienImage,
        imageCaption: "Exhibit A. Unconfirmed.",
    },
};
