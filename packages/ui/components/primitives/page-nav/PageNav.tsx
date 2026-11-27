import Link from "next/link";
import styles from "./PageNav.module.scss";

export interface PageNavProps {
    label: string;
    back: { label: string; href: string };
    next?: { label: string; title: string; href: string };
}

export const PageNav = ({ label, back, next }: PageNavProps) => (
    <nav className={styles.nav} aria-label={label}>
        <Link href={back.href} className={styles.back}>
            ← {back.label}
        </Link>
        {next && (
            <Link href={next.href} className={styles.next}>
                <span className={styles.nextLabel}>{next.label}</span>
                <span className={styles.nextTitle}>{next.title} →</span>
            </Link>
        )}
    </nav>
);
