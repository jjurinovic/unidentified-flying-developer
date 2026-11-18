import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stat } from "./Stat";

const meta = {
    title: "Blocks/Stats/Stat",
    component: Stat,
    args: { value: "1 337", label: "commits sighted" },
    decorators: [
        (Story) => (
            <dl>
                <Story />
            </dl>
        ),
    ],
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSymbol: Story = { args: { value: "∞", label: "coffee consumed" } };
