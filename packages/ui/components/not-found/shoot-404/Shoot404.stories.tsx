import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Shoot404 } from "./Shoot404";

const meta = {
    title: "Pages/NotFound/Shoot404",
    component: Shoot404,
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 720 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Shoot404>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
