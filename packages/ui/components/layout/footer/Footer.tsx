import Link from "next/link";
import type { NavigationItem } from "../../../utils/navigation";
import { Brand } from "../../primitives/brand/Brand";
import { BeamMeUp } from "./beam-me-up/BeamMeUp";
import { FooterNotice } from "./footer-notice/FooterNotice";
import styles from "./Footer.module.scss";

export interface SocialLink extends NavigationItem {
    profile?: boolean;
}

export interface FooterProps {
    siteName: string;
    tagline?: string;
    note?: string;
    disclaimer?: string;
    source?: string;
    privacy?: string;
    year: number;
    navigation: NavigationItem[];
    socialLinks: SocialLink[];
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
    source,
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
                                                    rel={
                                                        item.profile
                                                            ? "noreferrer me"
                                                            : "noreferrer"
                                                    }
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

                {(disclaimer || privacy) && (
                    <div className={styles.notices}>
                        {disclaimer && (
                            <FooterNotice
                                icon="👽"
                                label="Fiction notice"
                                text={disclaimer}
                                link={
                                    source ? { label: "Read the source", href: source } : undefined
                                }
                            />
                        )}
                        {privacy && <FooterNotice icon="🛰️" label="Privacy" text={privacy} />}
                    </div>
                )}

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {year} {siteName}
                        {note && <span className={styles.note}>{note}</span>}
                    </p>
                    <p className={styles.status}>
                        <span className={styles.signal} aria-hidden="true" />
                        Signal: online · Sector 7G
                    </p>
                    <BeamMeUp />
                </div>
            </div>
        </footer>
    );
};
