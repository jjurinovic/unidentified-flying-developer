import styles from "./FooterNotice.module.scss";

export interface FooterNoticeProps {
    icon: string;
    label: string;
    text: string;
}

export const FooterNotice = ({ icon, label, text }: FooterNoticeProps) => (
    <p className={styles.notice}>
        <span className={styles.label}>
            <span aria-hidden="true">{icon}</span> {label}
        </span>
        <span className={styles.text}>{text}</span>
    </p>
);
