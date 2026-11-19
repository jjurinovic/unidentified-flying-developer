import Link from "next/link";
import { initials } from "../../../utils/initials";
import { LogoMark } from "./logo-mark/LogoMark";
import styles from "./Brand.module.scss";

interface BrandProps {
    siteName: string;
    size?: "default" | "large";
}

export const Brand = ({ siteName, size = "default" }: BrandProps) => (
    <Link href="/" className={`${styles.brand} ${size === "large" ? styles.large : ""}`}>
        <LogoMark className={styles.mark} />
        <span className={styles.wordmark} aria-hidden="true">
            {initials(siteName)}
        </span>
        <span className={styles.visuallyHidden}>{siteName}</span>
    </Link>
);
