"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { Checkbox } from "../../../primitives/checkbox/Checkbox";
import type { QuestionAction, QuestionField, QuestionFormState } from "../AskTheAlien";
import styles from "./QuestionForm.module.scss";

const QUESTION_MAX_LENGTH = 300;

interface QuestionFormProps {
    action: QuestionAction;
}

const initialState: QuestionFormState = { status: "idle" };

export const QuestionForm = ({ action }: QuestionFormProps) => {
    const id = useId();
    const startedAt = useRef(0);
    const [state, formAction, pending] = useActionState<QuestionFormState, FormData>(
        (previous, formData) => {
            formData.set("startedAt", String(startedAt.current));
            return action(previous, formData);
        },
        initialState,
    );
    const [dismissed, setDismissed] = useState<QuestionFormState>();
    const values = state.status === "error" ? (state.values ?? {}) : {};
    const [length, setLength] = useState(values.question?.length ?? 0);

    useEffect(() => {
        startedAt.current = Date.now();
    }, []);

    if (state.status === "success" && dismissed !== state) {
        return (
            <div className={styles.success} role="status">
                <p className={styles.successTitle}>
                    <span aria-hidden="true">📡</span> Transmission sent
                </p>
                <p className={styles.successText}>{state.message}</p>
                <button
                    type="button"
                    className={styles.secondary}
                    onClick={() => {
                        setLength(0);
                        setDismissed(state);
                    }}
                >
                    Ask another question
                </button>
            </div>
        );
    }

    const errorFor = (field: QuestionField) =>
        state.status === "error" ? state.errors?.[field] : undefined;
    const describedBy = (field: QuestionField, ...extra: string[]) =>
        [errorFor(field) ? `${id}-${field}-error` : undefined, ...extra]
            .filter(Boolean)
            .join(" ") || undefined;
    const fieldError = (field: QuestionField) =>
        errorFor(field) && (
            <span id={`${id}-${field}-error`} className={styles.error}>
                {errorFor(field)}
            </span>
        );

    return (
        <form action={formAction} className={styles.form} noValidate>
            <p className={styles.channel}>
                <span className={styles.signal} aria-hidden="true" /> Channel open
            </p>

            <label className={styles.field}>
                <span className={styles.label}>Your question</span>
                <span className={styles.textareaWrap}>
                    <textarea
                        name="question"
                        className={styles.textarea}
                        required
                        maxLength={QUESTION_MAX_LENGTH}
                        rows={4}
                        defaultValue={values.question}
                        onChange={(event) => setLength(event.currentTarget.value.length)}
                        aria-invalid={Boolean(errorFor("question"))}
                        aria-describedby={describedBy("question", `${id}-question-count`)}
                    />
                    <span id={`${id}-question-count`} className={styles.count}>
                        {length}/{QUESTION_MAX_LENGTH}
                    </span>
                </span>
                {fieldError("question")}
            </label>

            <Checkbox
                name="publish"
                defaultChecked={values.publish !== "off"}
                label="Publish with an answer"
                hint="Untick it and only the developer will ever read it."
            />

            <div className={styles.trap} aria-hidden="true">
                <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
            </div>

            <p className={styles.notice}>
                Anonymous. You get a random pilot number, so please leave out names and contact
                details. Unanswered transmissions are deleted after 30 days.
            </p>

            <div className={styles.actions}>
                <button type="submit" className={styles.submit} disabled={pending}>
                    {pending ? "Transmitting…" : "Transmit"}
                </button>
                <p className={styles.status} role="status">
                    {state.status === "error" ? state.message : null}
                </p>
            </div>
        </form>
    );
};
