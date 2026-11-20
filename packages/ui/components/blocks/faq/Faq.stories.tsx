import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Faq } from "./Faq";

const meta = {
    title: "Blocks/Faq",
    component: Faq,
    args: {
        title: "Frequently asked",
        intro: "The questions that keep coming in on every frequency.",
        items: [
            {
                id: "1",
                question: "Do you take freelance work?",
                answer: "Yes, if it involves Next.js, a sensible content model and no deploys on a Friday.",
            },
            {
                id: "2",
                question: "What is this site built with?",
                answer: "Next.js with cache components, Contentful for the content and Convex for the saucer fleet.",
            },
            {
                id: "3",
                question: "Why do all your bugs show up at 03:14?",
                answer: "That is when the mothership syncs. I am working on a fix.\nPlease do not tell my manager.",
            },
        ],
    },
} satisfies Meta<typeof Faq>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutHeader: Story = { args: { title: undefined, intro: undefined } };
