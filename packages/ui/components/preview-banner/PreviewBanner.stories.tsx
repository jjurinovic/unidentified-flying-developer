import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { PreviewBanner } from "./PreviewBanner";

const meta = {
    title: "Layout/PreviewBanner",
    component: PreviewBanner,
    args: { exitAction: fn(async () => {}) },
    parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PreviewBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
