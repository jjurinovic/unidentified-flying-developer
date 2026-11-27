import styles from "./FooterNotice.module.scss";

export interface FooterNoticeProps {
    icon: string;
    label: string;
    text: string;
    link?: { label: string; href: string };
}

export const FooterNotice = ({ icon, label, text, link }: FooterNoticeProps) => (
    <p className={styles.notice}>
        <span className={styles.label}>
            <span aria-hidden="true">{icon}</span> {label}
        </span>
        <span className={styles.text}>
            {text}
            {link && (
                <>
                    {" "}
                    <a href={link.href} target="_blank" rel="noreferrer" className={styles.link}>
                        {link.label} ↗
                    </a>
                </>
            )}
        </span>
    </p>
);
