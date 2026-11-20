import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import { Hero, type HeroProps } from "@ufd/ui/blocks/hero/Hero";
import type { ReactNode } from "react";
import styles from "./PageDefault.module.scss";

export interface PageDefaultProps {
    title: string;
    hero?: HeroProps;
    children: ReactNode;
}

export const PageDefault = ({ title, hero, children }: PageDefaultProps) => (
    <AbductionTransition>
        <main className={styles.page}>
            <Hero {...(hero ?? { headline: title })} />
            <div className={styles.content}>{children}</div>
        </main>
    </AbductionTransition>
);
