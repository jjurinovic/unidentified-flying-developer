import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Dialog } from "./Dialog";

const meta = {
    title: "Primitives/Dialog",
    component: Dialog,
    args: {
        title: "Dark Mode for the Sun",
        children:
            "The client asked for a dark mode for their star. Shipped on time. The solar system is now freezing.",
        onClose: fn(),
    },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
