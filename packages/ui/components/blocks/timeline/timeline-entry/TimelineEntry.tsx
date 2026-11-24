import type { Inspect } from "../../../../utils/inspect";
import styles from "./TimelineEntry.module.scss";

export interface TimelineEntryProps {
    period: string;
    title: string;
    place?: string;
    description?: string;
    inspect?: Inspect<"period" | "title" | "place" | "description">;
}

export const TimelineEntry = ({
    period,
    title,
    place,
    description,
    inspect,
}: TimelineEntryProps) => (
    <li className={styles.entry}>
        <span className={styles.dot} aria-hidden="true" />
        <p className={styles.period} {...inspect?.period}>
            {period}
        </p>
        <div className={styles.content}>
            <h3 className={styles.title} {...inspect?.title}>
                {title}
            </h3>
            {place && (
                <p className={styles.place} {...inspect?.place}>
                    {place}
                </p>
            )}
            {description && (
                <p className={styles.description} {...inspect?.description}>
                    {description}
                </p>
            )}
        </div>
    </li>
);
