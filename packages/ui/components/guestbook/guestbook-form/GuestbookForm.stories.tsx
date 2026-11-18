import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { sightingKinds, type SightingAction } from "../Guestbook";
import { GuestbookForm } from "./GuestbookForm";

const succeed: SightingAction = async () => ({
    status: "success",
    message: "Our agents will verify it before it appears on the board.",
});

const fail: SightingAction = async (_state, formData) => ({
    status: "error",
    message: "Some fields need another look.",
    errors: { message: "Tell us a bit more about what you saw." },
    values: { name: String(formData.get("name") ?? "") },
});

const meta = {
    title: "Blocks/Guestbook/GuestbookForm",
    component: GuestbookForm,
    args: { action: succeed, kinds: sightingKinds },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 480 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof GuestbookForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithErrors: Story = { args: { action: fail } };
