import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Briefing } from "./Briefing";

const meta = {
    title: "Features/FlyingSaucer/Briefing",
    component: Briefing,
    parameters: {
        layout: "fullscreen",
        docs: { story: { inline: false, iframeHeight: 560 } },
    },
    args: {
        open: true,
        name: "Zorg",
        onNameChange: fn(),
        onFly: fn(),
        onClose: fn(),
    },
} satisfies Meta<typeof Briefing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPilots: Story = {
    args: { pilots: 3 },
};
