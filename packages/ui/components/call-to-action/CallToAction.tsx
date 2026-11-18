import Link from "next/link";
import styles from "./CallToAction.module.scss";

export interface CallToActionProps {
    eyebrow?: string;
    headline: string;
    text?: string;
    action?: { label: string; href: string };
}

export const CallToAction = ({ eyebrow, headline, text, action }: CallToActionProps) => (
    <section className={styles.callToAction}>
        <div className={styles.panel}>
            <span className={styles.beam} aria-hidden="true" />
            <span className={styles.ufo} aria-hidden="true">
                🛸
            </span>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            <h2 className={styles.headline}>{headline}</h2>
            {text && <p className={styles.text}>{text}</p>}
            {action &&
                (action.href.startsWith("/") ? (
                    <Link href={action.href} className={styles.button}>
                        {action.label}
                    </Link>
                ) : (
                    <a href={action.href} className={styles.button}>
                        {action.label}
                    </a>
                ))}
        </div>
    </section>
);
