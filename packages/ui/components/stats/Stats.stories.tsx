import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stats } from "./Stats";

const meta = {
    title: "Blocks/Stats",
    component: Stats,
    args: {
        title: "Case file #001",
        items: [
            { value: "1 337", label: "commits sighted" },
            { value: "03:14", label: "average deploy time" },
            { value: "0", label: "confirmed photos" },
            { value: "∞", label: "coffee consumed" },
        ],
    },
} satisfies Meta<typeof Stats>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoItems: Story = {
    args: {
        items: [
            { value: "12", label: "years in orbit" },
            { value: "42", label: "projects abducted" },
        ],
    },
};

export const WithoutTitle: Story = { args: { title: undefined } };
