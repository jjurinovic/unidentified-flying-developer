import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "./Header";

const meta = {
    title: "Layout/Header",
    component: Header,
    args: {
        siteName: "Unidentified Flying Developer",
        navigation: [
            { label: "Blog", href: "/blog" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
        ],
    },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
    globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const ActiveLink: Story = {
    parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/blog/first-contact" } } },
};

export const WithoutNavigation: Story = { args: { navigation: [] } };

export const OnScroll: Story = {
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div style={{ padding: "7rem 1rem 0" }}>
                <Story />
                {Array.from({ length: 40 }, (_, index) => (
                    <p key={index}>
                        Scroll down to fade in the backdrop behind the header. Sighting #{index + 1}
                        .
                    </p>
                ))}
            </div>
        ),
    ],
};
