import { formatDate } from "../../../../utils/format";
import styles from "./SightingCard.module.scss";

export interface SightingCardProps {
    id: string;
    name: string;
    kind: string;
    kindLabel: string;
    kindIcon: string;
    location?: string;
    message: string;
    reportedAt?: string;
}

export const SightingCard = ({
    name,
    kindLabel,
    kindIcon,
    location,
    message,
    reportedAt,
}: SightingCardProps) => (
    <li className={styles.card}>
        <p className={styles.kind}>
            <span aria-hidden="true">{kindIcon}</span> {kindLabel}
        </p>
        <blockquote className={styles.message}>{message}</blockquote>
        <p className={styles.meta}>
            <span className={styles.witness}>
                <span className={styles.name}>{name}</span>
                {location && <span>{location}</span>}
            </span>
            {reportedAt && <time dateTime={reportedAt}>{formatDate(reportedAt)}</time>}
        </p>
    </li>
);
