import { Stat, type StatItem } from "./stat/Stat";
import styles from "./Stats.module.scss";

export interface StatsProps {
    title?: string;
    items: StatItem[];
}

export const Stats = ({ title, items }: StatsProps) => (
    <section className={styles.stats}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <dl className={styles.grid}>
            {items.map((item, index) => (
                <Stat key={`${item.value}-${item.label}`} {...item} index={index} />
            ))}
        </dl>
    </section>
);
