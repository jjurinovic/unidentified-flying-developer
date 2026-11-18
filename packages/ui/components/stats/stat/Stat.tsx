import type { CSSProperties } from "react";
import styles from "./Stat.module.scss";

export interface StatItem {
    value: string;
    label: string;
}

interface StatProps extends StatItem {
    index?: number;
}

export const Stat = ({ value, label, index = 0 }: StatProps) => (
    <div className={styles.stat} style={{ "--index": index } as CSSProperties}>
        <dt className={styles.label}>{label}</dt>
        <dd className={styles.value}>{value}</dd>
    </div>
);
