"use server";

import type { QuestionField, QuestionFormState } from "@ufd/ui/blocks/ask-the-alien/AskTheAlien";
import { createDraftEntry } from "../shared/management";

const MIN_FILL_TIME_MS = 3000;
const MAX_LENGTH = { name: 40, email: 120, question: 300 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUCCESS: QuestionFormState = {
    status: "success",
    message: "The answer will appear here once it is decoded.",
};

export const submitQuestion = async (
    _state: QuestionFormState,
    formData: FormData,
): Promise<QuestionFormState> => {
    const read = (key: string) => String(formData.get(key) ?? "").trim();
    const values: Record<QuestionField, string> = {
        name: read("name"),
        email: read("email"),
        question: read("question"),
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

    const errors: Partial<Record<QuestionField, string>> = {};

    if (!values.question) {
        errors.question = "Ask something, anything.";
    } else if (values.question.length > MAX_LENGTH.question) {
        errors.question = `Keep it under ${MAX_LENGTH.question} characters.`;
    }

    if (!values.name) {
        errors.name = "Every signal needs a name, even a made-up one.";
    } else if (values.name.length > MAX_LENGTH.name) {
        errors.name = `Keep it under ${MAX_LENGTH.name} characters.`;
    }

    if (
        values.email &&
        (values.email.length > MAX_LENGTH.email || !EMAIL_PATTERN.test(values.email))
    ) {
        errors.email = "That does not look like an email address.";
    }

    if (Object.keys(errors).length > 0) {
        return { status: "error", message: "Some fields need another look.", errors, values };
    }

    try {
        await createDraftEntry("question", {
            name: values.name,
            email: values.email || undefined,
            question: values.question,
        });
    } catch (error) {
        console.error(error);
        return {
            status: "error",
            message: "Transmission failed. Please try again later.",
            values,
        };
    }

    return values.email
        ? { ...SUCCESS, message: `${SUCCESS.message} A private reply may also land in your inbox.` }
        : SUCCESS;
};
