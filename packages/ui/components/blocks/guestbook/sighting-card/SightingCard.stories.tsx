import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SightingCard } from "./SightingCard";

const meta = {
    title: "Blocks/Guestbook/SightingCard",
    component: SightingCard,
    args: {
        id: "1",
        name: "Agent Mulder",
        kind: "bug-0314",
        kindLabel: "Bug at 03:14",
        kindIcon: "🐛",
        location: "Basement, FBI HQ",
        message: "The tests passed locally. Then the lights went out.",
        reportedAt: "2026-11-12T03:14:00.000Z",
    },
    decorators: [
        (Story) => (
            <ul style={{ listStyle: "none", margin: 0, padding: 0, maxWidth: 360 }}>
                <Story />
            </ul>
        ),
    ],
} satisfies Meta<typeof SightingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutLocation: Story = { args: { location: undefined } };
