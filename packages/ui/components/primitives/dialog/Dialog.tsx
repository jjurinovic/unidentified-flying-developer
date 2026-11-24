"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import styles from "./Dialog.module.scss";

export interface DialogProps {
    title: string;
    children: ReactNode;
    onClose: () => void;
    closeLabel?: string;
}

export const Dialog = ({ title, children, onClose, closeLabel = "Close" }: DialogProps) => {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = ref.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    }, []);

    const close = () => ref.current?.close();

    return (
        <dialog
            ref={ref}
            className={styles.dialog}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    close();
                }
            }}
        >
            <div className={styles.panel}>
                <header className={styles.header}>
                    <h2 id={titleId} className={styles.title}>
                        {title}
                    </h2>
                    <button type="button" className={styles.close} onClick={close}>
                        <span className={styles.closeLabel}>{closeLabel}</span>
                        <span aria-hidden="true">×</span>
                    </button>
                </header>
                <div className={styles.body}>{children}</div>
            </div>
        </dialog>
    );
};
