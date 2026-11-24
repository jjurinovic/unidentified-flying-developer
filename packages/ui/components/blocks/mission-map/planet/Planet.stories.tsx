import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Planet } from "./Planet";

const meta = {
    title: "Blocks/MissionMap/Planet",
    component: Planet,
    args: { type: "rocky", status: "completed" },
} satisfies Meta<typeof Planet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rocky: Story = {};

export const Gas: Story = { args: { type: "gas" } };

export const Ice: Story = { args: { type: "ice" } };

export const Ringed: Story = { args: { type: "ringed" } };

export const InOrbit: Story = { args: { type: "ice", status: "in-orbit" } };

export const Crashed: Story = { args: { type: "gas", status: "crashed" } };

export const Large: Story = { args: { type: "ringed", size: "lg" } };
