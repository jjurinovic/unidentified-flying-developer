import styles from "./Footer.module.scss";

export interface FooterProps {
    tagline?: string;
    note?: string;
}

export const Footer = ({ tagline, note }: FooterProps) => {
    if (!tagline && !note) {
        return null;
    }

    return (
        <footer className={styles.footer}>
            {tagline && <p className={styles.tagline}>{tagline}</p>}
            {note && <p className={styles.note}>{note}</p>}
        </footer>
    );
};
