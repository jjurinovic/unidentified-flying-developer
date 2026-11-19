import styles from "./Ufo.module.scss";

interface UfoProps {
    className?: string;
}

export const Ufo = ({ className }: UfoProps) => (
    <svg
        viewBox="0 0 100 50"
        className={`${styles.ufo} ${className ?? ""}`}
        aria-hidden="true"
        focusable="false"
    >
        <ellipse cx="50" cy="41" rx="14" ry="4" className={styles.emitter} />
        <path d="M31 27 C31 9 69 9 69 27 Z" className={styles.dome} />
        <path d="M38 17 Q42 12 49 12" className={styles.glare} />
        <ellipse cx="50" cy="31" rx="46" ry="10" className={styles.hull} />
        <ellipse cx="50" cy="28" rx="40" ry="5" className={styles.rim} />
        <circle cx="25" cy="32" r="3.5" className={styles.light} />
        <circle cx="50" cy="34" r="3.5" className={styles.light} />
        <circle cx="75" cy="32" r="3.5" className={styles.light} />
    </svg>
);
