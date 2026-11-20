import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Transmission } from "./Transmission";

const meta = {
    title: "Blocks/AskTheAlien/Transmission",
    component: Transmission,
    args: {
        id: "1",
        name: "Ana",
        question: "Do you take freelance work?",
        answer: "Yes, if it involves Next.js and no deploys on a Friday.",
        askedAt: "2026-11-12T10:00:00.000Z",
    },
    decorators: [
        (Story) => (
            <ol style={{ listStyle: "none", margin: 0, padding: 0, maxWidth: 560 }}>
                <Story />
            </ol>
        ),
    ],
} satisfies Meta<typeof Transmission>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDate: Story = { args: { askedAt: undefined } };
