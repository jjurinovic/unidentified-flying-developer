import styles from "./TimelineEntry.module.scss";

export interface TimelineEntryProps {
    period: string;
    title: string;
    place?: string;
    description?: string;
}

export const TimelineEntry = ({ period, title, place, description }: TimelineEntryProps) => (
    <li className={styles.entry}>
        <span className={styles.dot} aria-hidden="true" />
        <p className={styles.period}>{period}</p>
        <div className={styles.content}>
            <h3 className={styles.title}>{title}</h3>
            {place && <p className={styles.place}>{place}</p>}
            {description && <p className={styles.description}>{description}</p>}
        </div>
    </li>
);
