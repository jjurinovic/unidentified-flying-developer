import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { startTransition, useState } from "react";
import { AbductionTransition } from "./AbductionTransition";

const pages = [
    { title: "Unidentified Flying Developer", text: "Frequently sighted in production." },
    { title: "About", text: "The case file on a developer nobody can confirm." },
    { title: "Contact", text: "Open a channel. Ask the alien." },
];

const Demo = () => {
    const [index, setIndex] = useState(0);
    const page = pages[index] ?? { title: "", text: "" };

    return (
        <div style={{ display: "grid", gap: "1rem", padding: "6rem 2rem" }}>
            <button
                type="button"
                style={{ justifySelf: "start" }}
                onClick={() => startTransition(() => setIndex((index + 1) % pages.length))}
            >
                Next page
            </button>
            <AbductionTransition key={index}>
                <section style={{ minHeight: "60vh" }}>
                    <h1>{page.title}</h1>
                    <p>{page.text}</p>
                </section>
            </AbductionTransition>
        </div>
    );
};

const meta = {
    title: "Features/AbductionTransition",
    component: AbductionTransition,
    parameters: { layout: "fullscreen" },
    args: { children: null },
    render: () => <Demo />,
} satisfies Meta<typeof AbductionTransition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
