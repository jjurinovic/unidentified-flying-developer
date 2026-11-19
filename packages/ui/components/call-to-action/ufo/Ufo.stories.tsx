import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Ufo } from "./Ufo";

const meta = {
    title: "Blocks/CallToAction/Ufo",
    component: Ufo,
    decorators: [
        (Story) => (
            <div style={{ width: 160 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Ufo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
