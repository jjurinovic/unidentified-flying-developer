import { Button } from "@ufd/ui/primitives/button/Button";
import Link from "next/link";
import styles from "./PageError.module.scss";

export interface PageErrorProps {
    onRetry: () => void;
}

export const PageError = ({ onRetry }: PageErrorProps) => (
    <main className={styles.error}>
        <p className={styles.code}>Signal lost</p>
        <h1 className={styles.title}>Something jammed the transmission.</h1>
        <p className={styles.text}>
            This page did not make it through. It might just be a passing solar storm, so try again,
            or head back home.
        </p>
        <div className={styles.actions}>
            <Button onClick={onRetry}>Try again</Button>
            <Link href="/" className={styles.link}>
                Beam me home
            </Link>
        </div>
    </main>
);
