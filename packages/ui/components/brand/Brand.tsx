import Link from "next/link";
import { initials } from "../../utils/initials";
import styles from "./Brand.module.scss";

interface BrandProps {
    siteName: string;
}

export const Brand = ({ siteName }: BrandProps) => (
    <Link href="/" className={styles.brand}>
        <span className={styles.badge} aria-hidden="true">
            <span className={styles.ufo}>🛸</span>
        </span>
        <span className={styles.initials} aria-hidden="true">
            {initials(siteName)}
        </span>
        <span className={styles.visuallyHidden}>{siteName}</span>
    </Link>
);
