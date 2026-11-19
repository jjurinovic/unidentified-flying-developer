import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Timeline } from "./Timeline";

const meta = {
    title: "Blocks/Timeline",
    component: Timeline,
    args: {
        title: "Sightings log",
        entries: [
            {
                period: "2023 – now",
                title: "Senior frontend developer",
                place: "Area 51 Labs",
                description: "Builds content platforms that nobody admits exist.",
            },
            {
                period: "2020 – 2023",
                title: "Full-stack developer",
                place: "Roswell Digital",
                description: "Recovered legacy code from a crash site and gave it types.",
            },
            {
                period: "2018",
                title: "First sighting in production",
                description: "A Friday deploy. Witnesses still talk about it.",
            },
        ],
    },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutTitle: Story = { args: { title: undefined } };
