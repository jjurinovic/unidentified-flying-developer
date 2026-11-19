import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

type Variant = "primary" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
}

export const Button = ({
    variant = "primary",
    className,
    type = "button",
    ...props
}: ButtonProps) => {
    const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");

    return <button type={type} className={classes} {...props} />;
};
