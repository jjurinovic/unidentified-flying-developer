import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MissionStatus } from "./MissionStatus";

const meta = {
    title: "Blocks/MissionMap/MissionStatus",
    component: MissionStatus,
    args: { status: "completed" },
} satisfies Meta<typeof MissionStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Completed: Story = {};

export const InOrbit: Story = { args: { status: "in-orbit" } };

export const Crashed: Story = { args: { status: "crashed" } };
