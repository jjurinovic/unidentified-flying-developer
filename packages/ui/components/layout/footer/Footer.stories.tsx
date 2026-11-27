import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "./Footer";

const meta = {
    title: "Layout/Footer",
    component: Footer,
    parameters: { layout: "fullscreen" },
    args: {
        siteName: "Unidentified Flying Developer",
        tagline: "Frequently sighted in production. Never confirmed.",
        note: "No developers were harmed in the making of this site.",
        disclaimer: "A work of fiction. All texts and images on this site are AI-generated.",
        privacy: "No cookies, no tracking. Questions are anonymous and moderated.",
        source: "https://github.com",
        year: 2026,
        navigation: [
            { label: "Blog", href: "/blog" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
        ],
        socialLinks: [
            { label: "GitHub", href: "https://github.com" },
            { label: "LinkedIn", href: "https://www.linkedin.com" },
            { label: "Bluesky", href: "https://bsky.app" },
        ],
    },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = {
    args: {
        tagline: undefined,
        note: undefined,
        disclaimer: undefined,
        privacy: undefined,
        navigation: [],
        socialLinks: [],
    },
};

export const Mobile: Story = {
    globals: { viewport: { value: "mobile1", isRotated: false } },
};
