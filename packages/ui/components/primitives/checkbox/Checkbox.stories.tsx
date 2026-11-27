import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "./Checkbox";

const meta = {
    title: "Primitives/Checkbox",
    component: Checkbox,
    args: {
        name: "keepPrivate",
        label: "Keep this transmission private",
        hint: "For projects and job offers. Never shown in the log, the reply goes to your email.",
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 420 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const WithoutHint: Story = { args: { hint: undefined } };

export const Disabled: Story = { args: { disabled: true } };
