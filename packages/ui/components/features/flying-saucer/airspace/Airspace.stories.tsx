import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useRef } from "react";
import { fn } from "storybook/test";
import { Airspace } from "./Airspace";

const Launchpad = (props: Omit<Parameters<typeof Airspace>[0], "launcherRef">) => {
    const launcherRef = useRef<HTMLDivElement>(null);

    return (
        <>
            <div
                ref={launcherRef}
                style={{ position: "fixed", right: "1rem", bottom: "1rem", width: 56, height: 56 }}
            />
            <Airspace {...props} launcherRef={launcherRef} />
        </>
    );
};

const meta = {
    title: "Features/FlyingSaucer/Airspace",
    component: Launchpad,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "The sky while a ship is flying. Takes off from the bottom right corner. Use the arrow keys to fly, shift to warp, space to beam things up, X to shoot and enter to say something.",
            },
            story: { inline: false, iframeHeight: 480 },
        },
    },
    args: {
        pilotName: "Zorg",
        onDock: fn(),
    },
    decorators: [
        (Story) => (
            <div style={{ minHeight: "150vh", padding: "2rem" }}>
                <h1>Sighting report</h1>
                <p>Hold space to beam this text up.</p>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Launchpad>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFleet: Story = {
    args: {
        fleet: [
            {
                id: "ufo-7f3",
                name: "Mulder",
                x: 0.3,
                y: 200,
                tilt: -6,
                beam: true,
                message: { text: "The truth is out there", at: 1 },
            },
            { id: "ufo-a21", x: 0.7, y: 200, tilt: 0, beam: false, damage: 1 },
            { id: "ufo-c94", x: 0.5, y: 360, tilt: 0, beam: false, destroyed: true },
        ],
    },
};

export const Damaged: Story = {
    args: { damage: 1 },
};
