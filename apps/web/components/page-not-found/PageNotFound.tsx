import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import Link from "next/link";
import { Shoot404 } from "@ufd/ui/features/shoot-404/Shoot404";
import styles from "./PageNotFound.module.scss";

export const PageNotFound = () => (
    <AbductionTransition>
        <main className={styles.notFound}>
            <p className={styles.code}>Error 404</p>
            <h1 className={styles.title}>This page has been abducted.</h1>
            <p className={styles.text}>
                We searched the whole sky. Either it never existed, or it is now being studied
                somewhere far away. You can head home, or shoot down the 404 that took it.
            </p>
            <Link href="/" className={styles.link}>
                Beam me home
            </Link>
            <div className={styles.game}>
                <Shoot404 />
            </div>
        </main>
    </AbductionTransition>
);
