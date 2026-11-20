import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AskTheAlien, type QuestionAction } from "./AskTheAlien";

const succeed: QuestionAction = async () => ({
    status: "success",
    message: "The answer will appear here once it is decoded.",
});

const meta = {
    title: "Blocks/AskTheAlien",
    component: AskTheAlien,
    args: {
        title: "Ask the alien",
        intro: "A project, a job, or something you always wanted to ask a developer from another planet? Send it over. Answered questions appear in the log.",
        action: succeed,
        transmissions: [
            {
                id: "1",
                name: "Ana",
                question: "Do you take freelance work?",
                answer: "Yes, if it involves Next.js and no deploys on a Friday.",
                askedAt: "2026-11-12T10:00:00.000Z",
            },
            {
                id: "2",
                name: "Agent Mulder",
                question: "Why do all your bugs show up at 03:14?",
                answer: "That is when the mothership syncs. I am working on a fix.\nPlease do not tell my manager.",
                askedAt: "2026-11-08T03:14:00.000Z",
            },
            {
                id: "3",
                name: "Petra",
                question: "Tabs or spaces?",
                answer: "Whatever Prettier says.",
                askedAt: "2026-10-30T18:00:00.000Z",
            },
        ],
    },
} satisfies Meta<typeof AskTheAlien>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { transmissions: [] } };
