import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { alienImage, ufoImage } from "../../../.storybook/fixtures";
import { Hero } from "./Hero";

const meta = {
    title: "Blocks/Hero",
    component: Hero,
    parameters: { layout: "fullscreen" },
    args: {
        headline: "Unidentified Flying Developer",
        subline: "Frequently sighted in production. Never confirmed.",
        image: ufoImage,
        cta: { label: "Read the sightings", href: "/blog" },
    },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FocalPoint: Story = {
    args: { image: { ...ufoImage, focalPoint: { x: 85, y: 50 } } },
};

export const WithCharacter: Story = {
    args: {
        image: undefined,
        character: alienImage,
    },
};

export const WithoutImage: Story = {
    args: { eyebrow: "Case file · About", headline: "About", image: undefined, cta: undefined },
};

export const HeadlineOnly: Story = {
    args: { subline: undefined, image: undefined, cta: undefined },
};
