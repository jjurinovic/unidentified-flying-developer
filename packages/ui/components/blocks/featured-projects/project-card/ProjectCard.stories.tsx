import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ufoImage } from "../../../../.storybook/fixtures";
import { ProjectCard } from "./ProjectCard";

const meta = {
    title: "Blocks/FeaturedProjects/ProjectCard",
    component: ProjectCard,
    args: {
        title: "Roswell API",
        summary: "Recovered from a crash site, now handles every request at 03:14.",
        image: ufoImage,
        tags: ["Node", "GraphQL"],
        url: "https://example.com",
        sizes: "360px",
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 360 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImage: Story = { args: { image: undefined } };

export const WithoutLink: Story = { args: { url: undefined } };
