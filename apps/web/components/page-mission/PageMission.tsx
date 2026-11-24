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
    inspect?: Inspect<"title"> & MissionReportProps["inspect"];
}

export const PageMission = ({ title, backHref, inspect, ...report }: PageMissionProps) => (
    <AbductionTransition>
        <main>
            <article className={styles.mission}>
                <p className={styles.eyebrow}>Mission report</p>
                <h1 className={styles.title} {...inspect?.title}>
                    {title}
                </h1>
                <MissionReport {...report} inspect={inspect} />
                <Link href={backHref} className={styles.back}>
                    ← Back to the mission map
                </Link>
            </article>
        </main>
    </AbductionTransition>
);
