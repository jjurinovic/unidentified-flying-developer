import { TimelineEntry, type TimelineEntryProps } from "./timeline-entry/TimelineEntry";
import styles from "./Timeline.module.scss";

export interface TimelineProps {
    title?: string;
    entries: TimelineEntryProps[];
}

export const Timeline = ({ title, entries }: TimelineProps) => (
    <section className={styles.timeline}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <ol className={styles.entries}>
            {entries.map((entry) => (
                <TimelineEntry key={`${entry.period}-${entry.title}`} {...entry} />
            ))}
        </ol>
    </section>
);
