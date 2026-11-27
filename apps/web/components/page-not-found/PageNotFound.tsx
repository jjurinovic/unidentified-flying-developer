import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import Link from "next/link";
import { Shoot404 } from "@ufd/ui/features/shoot-404/Shoot404";
import { NOT_FOUND } from "@/lib/not-found";
import styles from "./PageNotFound.module.scss";

export const PageNotFound = () => (
    <AbductionTransition>
        <main className={styles.notFound}>
            <p className={styles.code}>{NOT_FOUND.code}</p>
            <h1 className={styles.title}>{NOT_FOUND.title}</h1>
            <p className={styles.text}>
                {NOT_FOUND.text} You can head home, or shoot down the 404 that took it.
            </p>
            <Link href="/" className={styles.link}>
                {NOT_FOUND.homeLabel}
            </Link>
            <div className={styles.game}>
                <Shoot404 />
            </div>
        </main>
    </AbductionTransition>
);
