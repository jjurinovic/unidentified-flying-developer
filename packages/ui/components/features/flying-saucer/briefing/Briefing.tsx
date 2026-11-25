"use client";

import { useEffect, useId, useRef, type FormEvent } from "react";
import styles from "./Briefing.module.scss";

const NAME_LENGTH = 20;

interface BriefingProps {
    open: boolean;
    name: string;
    pilots?: number;
    onNameChange: (name: string) => void;
    onFly: () => void;
    onClose: () => void;
}

export const Briefing = ({
    open,
    name,
    pilots = 0,
    onNameChange,
    onFly,
    onClose,
}: BriefingProps) => {
    const titleId = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog || dialog.open === open) {
            return;
        }

        if (open) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [open]);

    const fly = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (name.trim()) {
            onFly();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className={styles.briefing}
            aria-labelledby={titleId}
            onClose={onClose}
        >
            <form onSubmit={fly}>
                <p className={styles.eyebrow}>Unidentified flying object</p>
                <h2 id={titleId} className={styles.title}>
                    Take the wheel
                </h2>
                <p className={styles.text}>
                    The ship is yours. Fly it around the page and beam up anything that looks
                    interesting. It all comes back, promise. Other pilots are fair game: two hits
                    and they are gone. Mind the black hole at the bottom of the page.
                </p>
                {pilots > 0 && (
                    <p className={styles.radar}>
                        {pilots} {pilots === 1 ? "pilot is" : "pilots are"} in the air right now.
                    </p>
                )}
                <dl className={styles.controls}>
                    <div>
                        <dt>
                            <kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd>
                        </dt>
                        <dd>Fly</dd>
                    </div>
                    <div>
                        <dt>
                            <kbd>Shift</kbd>
                        </dt>
                        <dd>Warp</dd>
                    </div>
                    <div>
                        <dt>
                            <kbd>Space</kbd>
                        </dt>
                        <dd>Beam up</dd>
                    </div>
                    <div>
                        <dt>
                            <kbd>X</kbd>
                        </dt>
                        <dd>Shoot</dd>
                    </div>
                    <div>
                        <dt>
                            <kbd>Enter</kbd>
                        </dt>
                        <dd>Say something</dd>
                    </div>
                    <div>
                        <dt>
                            <kbd>Esc</kbd>
                        </dt>
                        <dd>Land</dd>
                    </div>
                </dl>
                <label className={styles.field}>
                    <span className={styles.label}>Pilot name</span>
                    <input
                        className={styles.input}
                        value={name}
                        onChange={(event) => onNameChange(event.target.value)}
                        required
                        pattern=".*\S.*"
                        maxLength={NAME_LENGTH}
                        autoComplete="nickname"
                        spellCheck={false}
                        autoFocus
                    />
                </label>
                <div className={styles.actions}>
                    <button type="button" className={styles.secondary} onClick={onClose}>
                        Not now
                    </button>
                    <button type="submit" className={styles.primary}>
                        Fly
                    </button>
                </div>
            </form>
        </dialog>
    );
};
