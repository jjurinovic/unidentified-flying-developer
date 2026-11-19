import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ufoImage } from "../../../.storybook/fixtures";
import { FeaturedProjects } from "./FeaturedProjects";

const meta = {
    title: "Blocks/FeaturedProjects",
    component: FeaturedProjects,
    args: {
        title: "Evidence",
        projects: [
            {
                title: "Project Area 51",
                summary: "A content platform that nobody admits exists, serving millions anyway.",
                image: { ...ufoImage, focalPoint: { x: 60, y: 40 } },
                tags: ["Next.js", "Contentful", "Edge"],
                url: "https://example.com",
            },
            {
                title: "Roswell API",
                summary: "Recovered from a crash site, now handles every request at 03:14.",
                image: ufoImage,
                tags: ["Node", "GraphQL"],
                url: "https://example.com",
            },
            {
                title: "Crop Circles UI",
                summary: "A design system with suspiciously perfect geometry.",
                tags: ["React", "Storybook"],
            },
        ],
    },
} satisfies Meta<typeof FeaturedProjects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoProjects: Story = {
    args: { projects: meta.args.projects.slice(0, 2) },
};

export const OneProject: Story = {
    args: { projects: meta.args.projects.slice(0, 1) },
};
