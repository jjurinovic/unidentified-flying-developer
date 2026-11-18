"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import type { SightingAction, SightingField, SightingFormState } from "../Guestbook";
import styles from "./GuestbookForm.module.scss";

interface Kind {
    value: string;
    label: string;
    icon: string;
}

interface GuestbookFormProps {
    action: SightingAction;
    kinds: readonly Kind[];
}

const initialState: SightingFormState = { status: "idle" };

export const GuestbookForm = ({ action, kinds }: GuestbookFormProps) => {
    const id = useId();
    const startedAt = useRef(0);
    const [state, formAction, pending] = useActionState<SightingFormState, FormData>(
        (previous, formData) => {
            formData.set("startedAt", String(startedAt.current));
            return action(previous, formData);
        },
        initialState,
    );
    const [dismissed, setDismissed] = useState<SightingFormState>();

    useEffect(() => {
        startedAt.current = Date.now();
    }, []);

    if (state.status === "success" && dismissed !== state) {
        return (
            <div className={styles.success} role="status">
                <p className={styles.successTitle}>
                    <span aria-hidden="true">📡</span> Report received
                </p>
                <p className={styles.successText}>{state.message}</p>
                <button
                    type="button"
                    className={styles.secondary}
                    onClick={() => setDismissed(state)}
                >
                    Report another sighting
                </button>
            </div>
        );
    }

    const values = state.status === "error" ? (state.values ?? {}) : {};
    const errorFor = (field: SightingField) =>
        state.status === "error" ? state.errors?.[field] : undefined;
    const describedBy = (field: SightingField) =>
        errorFor(field) ? `${id}-${field}-error` : undefined;
    const fieldError = (field: SightingField) =>
        errorFor(field) && (
            <span id={`${id}-${field}-error`} className={styles.error}>
                {errorFor(field)}
            </span>
        );

    return (
        <form action={formAction} className={styles.form} noValidate>
            <div className={styles.row}>
                <label className={styles.field}>
                    <span className={styles.label}>Name</span>
                    <input
                        name="name"
                        className={styles.input}
                        required
                        maxLength={40}
                        autoComplete="nickname"
                        defaultValue={values.name}
                        aria-invalid={Boolean(errorFor("name"))}
                        aria-describedby={describedBy("name")}
                    />
                    {fieldError("name")}
                </label>
                <label className={styles.field}>
                    <span className={styles.label}>
                        Location <span className={styles.optional}>optional</span>
                    </span>
                    <input
                        name="location"
                        className={styles.input}
                        maxLength={40}
                        defaultValue={values.location}
                        aria-invalid={Boolean(errorFor("location"))}
                        aria-describedby={describedBy("location")}
                    />
                    {fieldError("location")}
                </label>
            </div>

            <fieldset className={styles.kinds} aria-describedby={describedBy("kind")}>
                <legend className={styles.label}>What did you see?</legend>
                <div className={styles.chips}>
                    {kinds.map((kind, index) => (
                        <label key={kind.value} className={styles.chip}>
                            <input
                                type="radio"
                                name="kind"
                                value={kind.value}
                                className={styles.radio}
                                defaultChecked={
                                    values.kind ? values.kind === kind.value : index === 0
                                }
                            />
                            <span aria-hidden="true">{kind.icon}</span> {kind.label}
                        </label>
                    ))}
                </div>
                {fieldError("kind")}
            </fieldset>

            <label className={styles.field}>
                <span className={styles.label}>Report</span>
                <textarea
                    name="message"
                    className={styles.textarea}
                    required
                    maxLength={500}
                    rows={4}
                    defaultValue={values.message}
                    aria-invalid={Boolean(errorFor("message"))}
                    aria-describedby={describedBy("message")}
                />
                {fieldError("message")}
            </label>

            <div className={styles.trap} aria-hidden="true">
                <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
            </div>

            <div className={styles.actions}>
                <button type="submit" className={styles.submit} disabled={pending}>
                    {pending ? "Transmitting…" : "Send report"}
                </button>
                <p className={styles.status} role="status">
                    {state.status === "error" ? state.message : null}
                </p>
            </div>
        </form>
    );
};
