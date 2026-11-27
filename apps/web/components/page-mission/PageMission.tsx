import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import {
    MissionReport,
    type MissionReportProps,
} from "@ufd/ui/blocks/mission-map/mission-report/MissionReport";
import type { Inspect } from "@ufd/ui/utils/inspect";
import Link from "next/link";
import styles from "./PageMission.module.scss";

export interface PageMissionProps extends Omit<MissionReportProps, "inspect"> {
    title: string;
    backHref: string;
    next?: { title: string; href: string };
    inspect?: Inspect<"title"> & MissionReportProps["inspect"];
}

export const PageMission = ({ title, backHref, next, inspect, ...report }: PageMissionProps) => (
    <AbductionTransition>
        <main>
            <article className={styles.mission}>
                <p className={styles.eyebrow}>Mission report</p>
                <h1 className={styles.title} {...inspect?.title}>
                    {title}
                </h1>
                <MissionReport {...report} inspect={inspect} />
                <nav className={styles.nav} aria-label="Missions">
                    <Link href={backHref} className={styles.link}>
                        ← Back to the mission map
                    </Link>
                    {next && (
                        <Link href={next.href} className={styles.next}>
                            <span className={styles.nextLabel}>Next mission</span>
                            <span className={styles.nextTitle}>{next.title} →</span>
                        </Link>
                    )}
                </nav>
            </article>
        </main>
    </AbductionTransition>
);
