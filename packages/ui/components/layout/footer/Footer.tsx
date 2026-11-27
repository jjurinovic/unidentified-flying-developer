import Link from "next/link";
import type { NavigationItem } from "../../../utils/navigation";
import { Brand } from "../../primitives/brand/Brand";
import styles from "./Footer.module.scss";

export interface FooterProps {
    siteName: string;
    tagline?: string;
    note?: string;
    disclaimer?: string;
    privacy?: string;
    year: number;
    navigation: NavigationItem[];
    socialLinks: NavigationItem[];
}

const splitLastSentence = (text: string) => {
    const match = /^(.*[.!?])\s+(\S.*)$/.exec(text);
    return match ? { lead: match[1], last: match[2] } : { lead: text, last: undefined };
};

export const Footer = ({
    siteName,
    tagline,
    note,
    disclaimer,
    privacy,
    year,
    navigation,
    socialLinks,
}: FooterProps) => {
    const statement = tagline ? splitLastSentence(tagline) : undefined;

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <div className={styles.intro}>
                        <Brand siteName={siteName} size="large" />

                        {statement && (
                            <p className={styles.statement}>
                                {statement.lead}
                                {statement.last && (
                                    <>
                                        {" "}
                                        <span className={styles.accent}>{statement.last}</span>
                                    </>
                                )}
                            </p>
                        )}
                    </div>

                    {(navigation.length > 0 || socialLinks.length > 0) && (
                        <div className={styles.links}>
                            {navigation.length > 0 && (
                                <nav aria-labelledby="footer-navigate" className={styles.column}>
                                    <h2 id="footer-navigate" className={styles.heading}>
                                        Navigate
                                    </h2>
                                    <ul className={styles.list}>
                                        {navigation.map((item) => (
                                            <li key={item.href}>
                                                <Link href={item.href} className={styles.link}>
                                                    {item.label}
                                                    <span
                                                        className={styles.arrow}
                                                        aria-hidden="true"
                                                    >
                                                        →
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            )}

                            {socialLinks.length > 0 && (
                                <div className={styles.column}>
                                    <h2 className={styles.heading}>Elsewhere</h2>
                                    <ul className={styles.list}>
                                        {socialLinks.map((item) => (
                                            <li key={item.href}>
                                                <a
                                                    href={item.href}
                                                    target="_blank"
                                                    rel="noreferrer me"
                                                    className={styles.link}
                                                >
                                                    {item.label}
                                                    <span
                                                        className={styles.arrow}
                                                        aria-hidden="true"
                                                    >
                                                        ↗
                                                    </span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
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

                {(disclaimer || privacy) && (
                    <div className={styles.notices}>
                        {disclaimer && (
                            <p className={styles.notice}>
                                <span className={styles.noticeLabel}>
                                    <span aria-hidden="true">👽</span> Fiction notice
                                </span>
                                <span className={styles.noticeText}>{disclaimer}</span>
                            </p>
                        )}
                        {privacy && (
                            <p className={styles.notice}>
                                <span className={styles.noticeLabel}>
                                    <span aria-hidden="true">🛰️</span> Privacy
                                </span>
                                <span className={styles.noticeText}>{privacy}</span>
                            </p>
                        )}
                    </div>
                )}
            </div>
        </footer>
    );
};
