"use server";

import type { QuestionField, QuestionFormState } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import { createDraftEntry } from "../shared/management";

const MIN_FILL_TIME_MS = 3000;
const MAX_QUESTION_LENGTH = 300;
const PILOT_NUMBER_MIN = 1000;
const PILOT_NUMBER_RANGE = 9000;

const SUCCESS: QuestionFormState = {
    status: "success",
    message: "The answer will appear here once it is decoded.",
};

const PRIVATE_SUCCESS: QuestionFormState = {
    status: "success",
    message: "Received on a private frequency. Only the developer will read it.",
};

const pilotName = () =>
    `Pilot #${PILOT_NUMBER_MIN + Math.floor(Math.random() * PILOT_NUMBER_RANGE)}`;

export const submitQuestion = async (
    _state: QuestionFormState,
    formData: FormData,
): Promise<QuestionFormState> => {
    const read = (key: string) => String(formData.get(key) ?? "").trim();
    const values: Record<QuestionField, string> = {
        question: read("question"),
        publish: read("publish") ? "on" : "off",
    };

    if (read("website")) {
        return SUCCESS;
    }

    const startedAt = Number(read("startedAt"));

    if (!startedAt || Date.now() - startedAt < MIN_FILL_TIME_MS) {
        return {
            status: "error",
            message: "That was faster than light. Please try again.",
            values,
        };
    }

    if (!values.question) {
        return {
            status: "error",
            message: "Some fields need another look.",
            errors: { question: "Ask something, anything." },
            values,
        };
    }

    if (values.question.length > MAX_QUESTION_LENGTH) {
        return {
            status: "error",
            message: "Some fields need another look.",
            errors: { question: `Keep it under ${MAX_QUESTION_LENGTH} characters.` },
            values,
        };
    }

    const keepPrivate = values.publish === "off";

    try {
        await createDraftEntry("question", {
            name: pilotName(),
            question: values.question,
            keepPrivate,
        });
    } catch (error) {
        console.error(error);
        return {
            status: "error",
            message: "Transmission failed. Please try again later.",
            values,
        };
    }

    return keepPrivate ? PRIVATE_SUCCESS : SUCCESS;
};
