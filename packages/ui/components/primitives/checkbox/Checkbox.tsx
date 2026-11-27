import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import styles from "./Checkbox.module.scss";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
    label: ReactNode;
    hint?: ReactNode;
}

export const Checkbox = ({ label, hint, className, ...props }: CheckboxProps) => {
    const hintId = useId();

    return (
        <label className={[styles.checkbox, className].filter(Boolean).join(" ")}>
            <input
                type="checkbox"
                className={styles.input}
                aria-describedby={hint ? hintId : undefined}
                {...props}
            />
            <span className={styles.box} aria-hidden="true">
                <svg viewBox="0 0 16 16" className={styles.check} focusable="false">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
            </span>
            <span className={styles.text}>
                <span className={styles.label}>{label}</span>
                {hint && (
                    <span id={hintId} className={styles.hint}>
                        {hint}
                    </span>
                )}
            </span>
        </label>
    );
};
