import Link from "next/link";
import styles from "./NotFound.module.scss";

export const NotFound = () => (
    <section className={styles.notFound}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>This page has been abducted.</h1>
        <p className={styles.text}>
            We searched the whole sky. Either it never existed, or it is now being studied somewhere
            far away.
        </p>
        <Link href="/" className={styles.link}>
            Beam me home
        </Link>
    </section>
);
