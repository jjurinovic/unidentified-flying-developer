import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DesktopNavigation } from "./DesktopNavigation";

const meta = {
    title: "Layout/Header/DesktopNavigation",
    component: DesktopNavigation,
    args: {
        navigation: [
            { label: "Blog", href: "/blog" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
        ],
    },
} satisfies Meta<typeof DesktopNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActiveLink: Story = {
    parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
};
