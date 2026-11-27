import Link from "next/link";
import type { CSSProperties } from "react";
import type { Inspect } from "../../../utils/inspect";
import { MissionStatus } from "./mission-status/MissionStatus";
import { Planet, type MissionStatusValue, type PlanetType } from "./planet/Planet";
import styles from "./MissionMap.module.scss";

export interface MissionMapItem {
    title: string;
    href: string;
    summary: string;
    status: MissionStatusValue;
    planetType: PlanetType;
    inspect?: Inspect<"title" | "summary" | "status" | "planetType">;
}

export interface MissionMapProps {
    title?: string;
    missions: MissionMapItem[];
    inspect?: Inspect<"title">;
}

const STATUS_ORDER: readonly MissionStatusValue[] = ["completed", "in-orbit", "crashed"];

const INNER_ORBIT_PERCENT = 34;
const BASE_PERIOD_SECONDS = 40;
const PERIOD_STEP_SECONDS = 16;
const GOLDEN_ANGLE_DEGREES = 137.5;

const orbitStyle = (index: number, count: number): CSSProperties => {
    const progress = count > 1 ? index / (count - 1) : 1;
    const size = INNER_ORBIT_PERCENT + (100 - INNER_ORBIT_PERCENT) * progress;

    return {
        "--orbit-size": `${size}%`,
        "--orbit-period": `${BASE_PERIOD_SECONDS + PERIOD_STEP_SECONDS * index}s`,
        "--orbit-start": `${GOLDEN_ANGLE_DEGREES * index}deg`,
    } as CSSProperties;
};

const statusCounts = (missions: MissionMapItem[]) =>
    STATUS_ORDER.map((status) => ({
        status,
        count: missions.filter((mission) => mission.status === status).length,
    })).filter(({ count }) => count > 0);

export const MissionMap = ({ title, missions, inspect }: MissionMapProps) => (
    <section className={styles.missionMap}>
        <div className={styles.header}>
            {title && (
                <h2 className={styles.title} {...inspect?.title}>
                    {title}
                </h2>
            )}
            <ul className={styles.legend} aria-label="Missions by status">
                {statusCounts(missions).map(({ status, count }) => (
                    <li key={status} className={styles.legendItem}>
                        <MissionStatus status={status} />
                        <span className={styles.legendCount}>{count}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className={styles.system}>
            <span className={styles.sun} aria-hidden="true" />
            <ul className={styles.orbits}>
                {missions.map((mission, index) => (
                    <li
                        key={mission.href}
                        className={styles.orbit}
                        style={orbitStyle(index, missions.length)}
                    >
                        <div className={styles.arm}>
                            <div className={styles.anchor}>
                                <div className={styles.upright}>
                                    <Link href={mission.href} className={styles.planetLink}>
                                        <span {...mission.inspect?.planetType}>
                                            <Planet
                                                type={mission.planetType}
                                                status={mission.status}
                                            />
                                        </span>
                                        <span className={styles.label} {...mission.inspect?.title}>
                                            {mission.title}
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        <h3 className={styles.logTitle}>Mission log</h3>
        <ul className={styles.list}>
            {missions.map((mission) => (
                <li key={mission.href}>
                    <Link href={mission.href} className={styles.card}>
                        <Planet type={mission.planetType} status={mission.status} />
                        <span className={styles.cardBody}>
                            <span className={styles.cardTitle}>{mission.title}</span>
                            <span className={styles.cardSummary}>{mission.summary}</span>
                            <MissionStatus status={mission.status} />
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    </section>
);
