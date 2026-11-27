import type { CSSProperties } from "react";
import type { Inspect } from "../../../../utils/inspect";
import styles from "./Stat.module.scss";

export interface StatItem {
    value: string;
    label: string;
    inspect?: Inspect<"value" | "label">;
}

interface StatProps extends StatItem {
    index?: number;
}

export const Stat = ({ value, label, inspect, index = 0 }: StatProps) => (
    <div className={styles.stat} style={{ "--reveal-index": index } as CSSProperties}>
        <dt className={styles.label} {...inspect?.label}>
            {label}
        </dt>
        <dd className={styles.value} {...inspect?.value}>
            {value}
        </dd>
    </div>
);
