import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BeamMeUp } from "./BeamMeUp";

const meta = {
    title: "Layout/Footer/BeamMeUp",
    component: BeamMeUp,
} satisfies Meta<typeof BeamMeUp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
