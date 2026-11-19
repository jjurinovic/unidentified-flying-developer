import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { richTextContent } from "../../../.storybook/fixtures";
import { RichText } from "./RichText";

const meta = {
    title: "Primitives/RichText",
    component: RichText,
    args: { content: richTextContent },
} satisfies Meta<typeof RichText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllElements: Story = {};
