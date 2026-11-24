import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { missionMapItems } from "../../../.storybook/fixtures";
import { MissionMap } from "./MissionMap";

const meta = {
    title: "Blocks/MissionMap",
    component: MissionMap,
    args: { title: "Known missions", missions: missionMapItems },
} satisfies Meta<typeof MissionMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleMission: Story = { args: { missions: missionMapItems.slice(0, 1) } };
