import { Button } from "@ufd/ui/button";
import styles from "./page.module.scss";

export default function HomePage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <h1 className={styles.title}>Unidentified Flying Developer</h1>
                <p className={styles.subtitle}>Next.js · SCSS Modules · Turborepo</p>
                <div className={styles.actions}>
                    <Button>Primary</Button>
                    <Button variant="ghost">Ghost</Button>
                </div>
            </section>
        </main>
    );
}
