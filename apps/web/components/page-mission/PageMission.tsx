import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import {
    MissionReport,
    type MissionReportProps,
} from "@ufd/ui/blocks/mission-map/mission-report/MissionReport";
import { PageNav } from "@ufd/ui/primitives/page-nav/PageNav";
import type { Inspect } from "@ufd/ui/utils/inspect";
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
                <PageNav
                    label="Missions"
                    back={{ label: "Back to the mission map", href: backHref }}
                    next={next && { label: "Next mission", ...next }}
                />
            </article>
        </main>
    </AbductionTransition>
);
