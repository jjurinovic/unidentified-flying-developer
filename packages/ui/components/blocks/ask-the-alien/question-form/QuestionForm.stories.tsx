import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { QuestionAction } from "../AskTheAlien";
import { QuestionForm } from "./QuestionForm";

const succeed: QuestionAction = async () => ({
    status: "success",
    message: "The answer will appear here once it is decoded.",
});

const fail: QuestionAction = async (_state, formData) => ({
    status: "error",
    message: "Some fields need another look.",
    errors: { email: "That does not look like an email address." },
    values: {
        name: String(formData.get("name") ?? ""),
        question: String(formData.get("question") ?? ""),
        email: String(formData.get("email") ?? ""),
    },
});

const meta = {
    title: "Blocks/AskTheAlien/QuestionForm",
    component: QuestionForm,
    args: { action: succeed },
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 480 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof QuestionForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithErrors: Story = { args: { action: fail } };
