import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { articleCards, richTextContent, ufoImage } from "../../.storybook/fixtures";
import { PageView } from "./PageView";

const meta = {
    title: "Views/PageView",
    component: PageView,
    parameters: { layout: "fullscreen" },
    args: {
        title: "Home",
        hero: {
            headline: "Unidentified Flying Developer",
            subline: "Frequently sighted in production. Never confirmed.",
            image: ufoImage,
            cta: { label: "Read the sightings", href: "/blog" },
        },
        blocks: [
            { type: "textBlock", id: "intro", content: richTextContent },
            {
                type: "articleList",
                id: "latest",
                title: "Latest sightings",
                articles: articleCards,
            },
        ],
    },
} satisfies Meta<typeof PageView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHero: Story = {};

export const WithoutHero: Story = { args: { title: "About", hero: undefined } };
