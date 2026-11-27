import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { alienImage } from "../../../../.storybook/fixtures";
import { Sighting } from "./Sighting";

const meta = {
    title: "Blocks/Hero/Sighting",
    component: Sighting,
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Sighting>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EmptyBeam: Story = {};

export const WithObject: Story = { args: { image: alienImage } };
