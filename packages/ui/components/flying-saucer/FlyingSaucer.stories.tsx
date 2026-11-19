import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FlyingSaucer } from "./FlyingSaucer";

const meta = {
    title: "Layout/FlyingSaucer",
    component: FlyingSaucer,
    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component:
                    "Docks in the bottom right corner on desktop. Click it, press Fly, then use the arrow keys to fly and space to beam things up.",
            },
            story: { inline: false, iframeHeight: 480 },
        },
    },
    decorators: [
        (Story) => (
            <div style={{ minHeight: "150vh", padding: "2rem" }}>
                <h1>Sighting report</h1>
                <p>Fly over this text and hold space to beam it up.</p>
                <ul>
                    <li>Bright lights over the office</li>
                    <li>Unexplained deploys at 3 a.m.</li>
                    <li>Coffee missing from the kitchen</li>
                </ul>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof FlyingSaucer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFleet: Story = {
    args: {
        pilots: 3,
        fleet: [
            { id: "ufo-7f3", x: 0.3, y: 160, tilt: -6, beam: true },
            { id: "ufo-a21", x: 0.7, y: 320, tilt: 4, beam: false },
        ],
    },
};
