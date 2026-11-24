import type { Inspect } from "../../../utils/inspect";
import { Stat, type StatItem } from "./stat/Stat";
import styles from "./Stats.module.scss";

export interface StatsProps {
    title?: string;
    items: StatItem[];
    inspect?: Inspect<"title">;
}

export const Stats = ({ title, items, inspect }: StatsProps) => (
    <section className={styles.stats}>
        {title && (
            <h2 className={styles.title} {...inspect?.title}>
                {title}
            </h2>
        )}
        <dl className={styles.grid}>
            {items.map((item, index) => (
                <Stat key={`${item.value}-${item.label}`} {...item} index={index} />
            ))}
        </dl>
    </section>
);
