import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Brand } from "./Brand";

const meta = {
    title: "Primitives/Brand",
    component: Brand,
    args: { siteName: "Unidentified Flying Developer" },
} satisfies Meta<typeof Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = { args: { size: "large" } };
