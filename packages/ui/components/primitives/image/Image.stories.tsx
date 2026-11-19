import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ufoImage } from "../../../.storybook/fixtures";
import { Image } from "./Image";

const meta = {
    title: "Primitives/Image",
    component: Image,
    args: { image: ufoImage, sizes: "100vw" },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 600 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
