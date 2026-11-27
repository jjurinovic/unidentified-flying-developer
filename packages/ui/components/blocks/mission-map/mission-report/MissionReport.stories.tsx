import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { missionReportContent, ufoImage } from "../../../../.storybook/fixtures";
import { MissionReport } from "./MissionReport";

const meta = {
    title: "Blocks/MissionMap/MissionReport",
    component: MissionReport,
    args: {
        summary:
            "The client asked for a dark mode for their star. Shipped on time. The solar system is now freezing.",
        status: "crashed",
        planetType: "gas",
        content: missionReportContent,
    },
} satisfies Meta<typeof MissionReport>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCover: Story = { args: { cover: ufoImage } };

export const WithMissionFile: Story = {
    args: {
        year: "2022",
        client: "Sol Corporation",
        stack: ["Planet Contentfull", "Design tokens"],
    },
};

export const SummaryOnly: Story = { args: { content: [] } };
