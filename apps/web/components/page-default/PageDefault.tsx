import { Hero, type HeroProps } from "@ufd/ui/blocks/hero/Hero";
import type { ReactNode } from "react";
import styles from "./PageDefault.module.scss";

export interface PageDefaultProps {
    title: string;
    hero?: HeroProps;
    children: ReactNode;
}

export const PageDefault = ({ title, hero, children }: PageDefaultProps) => (
    <main className={styles.page}>
        {hero && <Hero {...hero} />}
        <div className={hero ? styles.content : styles.contentBelowHeader}>
            {!hero && <h1 className={styles.title}>{title}</h1>}
            {children}
        </div>
    </main>
);
