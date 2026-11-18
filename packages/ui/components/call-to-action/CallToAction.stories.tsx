import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CallToAction } from "./CallToAction";

const meta = {
    title: "Blocks/CallToAction",
    component: CallToAction,
    args: {
        eyebrow: "Make contact",
        headline: "Seen something? Report a sighting.",
        text: "Got a project, a bug that only happens at 03:14, or just want to say hi? Send a signal.",
        action: { label: "Send a signal", href: "mailto:hello@example.com" },
    },
} satisfies Meta<typeof CallToAction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InternalLink: Story = {
    args: { action: { label: "Read the sightings", href: "/blog" } },
};

export const HeadlineOnly: Story = {
    args: { eyebrow: undefined, text: undefined, action: undefined },
};
