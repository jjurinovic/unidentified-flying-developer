import Link from "next/link";
import type { NavigationItem } from "../../utils/navigation";
import { Brand } from "../brand/Brand";
import styles from "./Footer.module.scss";

export interface FooterProps {
    siteName: string;
    tagline?: string;
    note?: string;
    year: number;
    navigation: NavigationItem[];
    socialLinks: NavigationItem[];
}

export const Footer = ({ siteName, tagline, note, year, navigation, socialLinks }: FooterProps) => (
    <footer className={styles.footer}>
        <div className={styles.top}>
            <div className={styles.about}>
                <Brand siteName={siteName} />
                {tagline && <p className={styles.tagline}>{tagline}</p>}
            </div>

            {navigation.length > 0 && (
                <nav aria-labelledby="footer-navigation" className={styles.column}>
                    <h2 id="footer-navigation" className={styles.heading}>
                        Navigate
                    </h2>
                    <ul className={styles.links}>
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className={styles.link}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}

            {socialLinks.length > 0 && (
                <div className={styles.column}>
                    <h2 className={styles.heading}>Elsewhere</h2>
                    <ul className={styles.links}>
                        {socialLinks.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer me"
                                    className={styles.link}
                                >
                                    {item.label}
                                    <span className={styles.arrow} aria-hidden="true">
                                        ↗
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>

        <div className={styles.bottom}>
            <p className={styles.copyright}>
                © {year} {siteName}
                {note && <span className={styles.note}>{note}</span>}
            </p>
            <p className={styles.status}>
                <span className={styles.signal} aria-hidden="true" />
                Signal: online · Sector 7G
            </p>
            <a href="#" className={styles.backToTop}>
                Beam me up ↑
            </a>
        </div>
    </footer>
);
