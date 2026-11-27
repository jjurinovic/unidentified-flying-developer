import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FooterNotice } from "./FooterNotice";

const meta = {
    title: "Layout/Footer/FooterNotice",
    component: FooterNotice,
    args: {
        icon: "👽",
        label: "Fiction notice",
        text: "A work of fiction. All texts and images on this site are AI-generated.",
    },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 520 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof FooterNotice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fiction: Story = {};

export const Privacy: Story = {
    args: {
        icon: "🛰️",
        label: "Privacy",
        text: "No cookies and no tracking. Questions are anonymous and moderated, and unanswered ones are deleted after 30 days.",
    },
};

export const WithLink: Story = {
    args: { link: { label: "Read the source", href: "https://github.com" } },
};
