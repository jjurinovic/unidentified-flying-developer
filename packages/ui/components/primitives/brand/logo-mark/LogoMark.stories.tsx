import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LogoMark } from "./LogoMark";

const meta = {
    title: "Primitives/Brand/LogoMark",
    component: LogoMark,
    decorators: [
        (Story) => (
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                <div style={{ width: 160 }}>
                    <Story />
                </div>
                <div style={{ width: 44 }}>
                    <Story />
                </div>
                <div style={{ width: 24 }}>
                    <Story />
                </div>
            </div>
        ),
    ],
} satisfies Meta<typeof LogoMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
