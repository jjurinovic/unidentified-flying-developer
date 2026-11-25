import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TRANSMISSION_STORAGE_KEY, Transmission } from "./Transmission";

const meta = {
    title: "Features/Transmission",
    component: Transmission,
    args: {
        title: "Incoming transmission",
        message:
            "Everything on this site is fiction. Texts and images are AI-generated, and any resemblance to real developers, living or deployed, is purely coincidental.",
        acceptLabel: "Roger that",
        link: { label: "Wait, what?", href: "/about" },
    },
    beforeEach: () => {
        localStorage.removeItem(TRANSMISSION_STORAGE_KEY);
    },
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "Arrives once per visitor, a moment after the first page load. The answer is remembered in localStorage; reload the story to see it again.",
            },
            story: { inline: false, iframeHeight: 480 },
        },
    },
    decorators: [
        (Story) => (
            <div style={{ minHeight: "100vh", padding: "2rem" }}>
                <h1>Sighting report</h1>
                <p>Wait a second for the transmission to arrive.</p>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Transmission>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutLink: Story = {
    args: { link: undefined },
};
