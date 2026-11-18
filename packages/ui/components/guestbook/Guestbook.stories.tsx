import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Guestbook, type SightingAction } from "./Guestbook";

const succeed: SightingAction = async () => ({
    status: "success",
    message: "Our agents will verify it before it appears on the board.",
});

const meta = {
    title: "Blocks/Guestbook",
    component: Guestbook,
    args: {
        title: "Report a sighting",
        intro: "Seen the developer in the wild? File a report. Confirmed sightings appear on the board.",
        action: succeed,
        sightings: [
            {
                id: "1",
                name: "Agent Mulder",
                kind: "bug-0314",
                location: "Basement, FBI HQ",
                message: "The tests passed locally. Then the lights went out.",
                reportedAt: "2026-11-12T03:14:00.000Z",
            },
            {
                id: "2",
                name: "Anonymous PM",
                kind: "friday-deploy",
                message:
                    "Saw them deploy at 16:59 on a Friday. Production is still fine. I have questions.",
                reportedAt: "2026-11-08T16:59:00.000Z",
            },
            {
                id: "3",
                name: "Farmer Joe",
                kind: "ufo",
                location: "Roswell",
                message:
                    "Bright green light over the barn, then a perfectly formatted pull request.",
                reportedAt: "2026-10-30T22:00:00.000Z",
            },
        ],
    },
} satisfies Meta<typeof Guestbook>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { sightings: [] } };
