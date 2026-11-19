import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AbductionLink } from "./AbductionLink";

const meta = {
    title: "Blocks/CallToAction/AbductionLink",
    component: AbductionLink,
    args: { href: "/contact", label: "Send a signal" },
} satisfies Meta<typeof AbductionLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
