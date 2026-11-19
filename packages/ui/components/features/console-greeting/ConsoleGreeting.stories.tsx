import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ConsoleGreeting } from "./ConsoleGreeting";

const meta = {
    title: "Features/ConsoleGreeting",
    component: ConsoleGreeting,
    args: { siteName: "Unidentified Flying Developer", reportHref: "/contact" },
    parameters: {
        docs: {
            description: {
                component: "Renders nothing. Open the browser console to see the greeting.",
            },
        },
    },
} satisfies Meta<typeof ConsoleGreeting>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
