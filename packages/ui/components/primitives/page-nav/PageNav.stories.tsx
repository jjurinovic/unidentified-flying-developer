import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageNav } from "./PageNav";

const meta = {
    title: "Primitives/PageNav",
    component: PageNav,
    args: {
        label: "Missions",
        back: { label: "Back to the mission map", href: "/missions" },
        next: { label: "Next mission", title: "Ring Buffer", href: "/missions/ring-buffer" },
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 720 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PageNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutNext: Story = { args: { next: undefined } };
