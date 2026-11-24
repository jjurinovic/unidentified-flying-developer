import type { Inspect } from "../../../utils/inspect";
import { TimelineEntry, type TimelineEntryProps } from "./timeline-entry/TimelineEntry";
import styles from "./Timeline.module.scss";

export interface TimelineProps {
    title?: string;
    entries: TimelineEntryProps[];
    inspect?: Inspect<"title">;
}

export const Timeline = ({ title, entries, inspect }: TimelineProps) => (
    <section className={styles.timeline}>
        {title && (
            <h2 className={styles.title} {...inspect?.title}>
                {title}
            </h2>
        )}
        <ol className={styles.entries}>
            {entries.map((entry) => (
                <TimelineEntry key={`${entry.period}-${entry.title}`} {...entry} />
            ))}
        </ol>
    </section>
);
