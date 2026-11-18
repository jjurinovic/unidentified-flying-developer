import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TimelineEntry } from "./TimelineEntry";

const meta = {
    title: "Blocks/Timeline/TimelineEntry",
    component: TimelineEntry,
    args: {
        period: "2020 – 2023",
        title: "Full-stack developer",
        place: "Roswell Digital",
        description: "Recovered legacy code from a crash site and gave it types.",
    },
    decorators: [
        (Story) => (
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <Story />
            </ol>
        ),
    ],
} satisfies Meta<typeof TimelineEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TitleOnly: Story = { args: { place: undefined, description: undefined } };
