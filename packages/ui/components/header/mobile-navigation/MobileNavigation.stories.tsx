import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MobileNavigation } from "./MobileNavigation";

const meta = {
    title: "Layout/Header/MobileNavigation",
    component: MobileNavigation,
    args: {
        brand: <strong>🛸 UFD</strong>,
        navigation: [
            { label: "Blog", href: "/blog" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
        ],
    },
    globals: { viewport: { value: "mobile1", isRotated: false } },
} satisfies Meta<typeof MobileNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActiveLink: Story = {
    parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/blog/first-contact" } } },
};
