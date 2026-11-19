"use server";

import {
    sightingKinds,
    type SightingField,
    type SightingFormState,
} from "@ufd/ui/blocks/guestbook/Guestbook";
import { createDraftEntry } from "../shared/management";

const MIN_FILL_TIME_MS = 3000;
const MAX_LENGTH = { name: 40, location: 40, message: 500 };

const SUCCESS: SightingFormState = {
    status: "success",
    message: "Our agents will verify it before it appears on the board.",
};

export const submitSighting = async (
    _state: SightingFormState,
    formData: FormData,
): Promise<SightingFormState> => {
    const read = (key: string) => String(formData.get(key) ?? "").trim();
    const values: Record<SightingField, string> = {
        name: read("name"),
        kind: read("kind"),
        location: read("location"),
        message: read("message"),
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

    const errors: Partial<Record<SightingField, string>> = {};
    if (!values.name) {
        errors.name = "Every witness needs a name, even a made-up one.";
    } else if (values.name.length > MAX_LENGTH.name) {
        errors.name = `Keep it under ${MAX_LENGTH.name} characters.`;
    }
    if (!sightingKinds.some((kind) => kind.value === values.kind)) {
        errors.kind = "Pick what you saw.";
    }
    if (values.location.length > MAX_LENGTH.location) {
        errors.location = `Keep it under ${MAX_LENGTH.location} characters.`;
    }
    if (!values.message) {
        errors.message = "Tell us what you saw.";
    } else if (values.message.length > MAX_LENGTH.message) {
        errors.message = `Keep it under ${MAX_LENGTH.message} characters.`;
    }

    if (Object.keys(errors).length > 0) {
        return { status: "error", message: "Some fields need another look.", errors, values };
    }

    try {
        await createDraftEntry("sighting", {
            name: values.name,
            kind: values.kind,
            location: values.location || undefined,
            message: values.message,
        });
    } catch (error) {
        console.error(error);
        return {
            status: "error",
            message: "Transmission failed. Please try again later.",
            values,
        };
    }

    return SUCCESS;
};
