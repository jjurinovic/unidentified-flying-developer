import type { InspectAttributes } from "../../../../utils/inspect";
import type { MissionStatusValue } from "../planet/Planet";
import styles from "./MissionStatus.module.scss";

interface MissionStatusProps {
    status: MissionStatusValue;
    inspect?: InspectAttributes;
}

export const missionStatusLabels: Record<MissionStatusValue, string> = {
    completed: "Mission complete",
    "in-orbit": "Still in orbit",
    crashed: "Crashed",
};

const classes: Record<MissionStatusValue, string | undefined> = {
    completed: styles.completed,
    "in-orbit": styles.inOrbit,
    crashed: styles.crashed,
};

export const MissionStatus = ({ status, inspect }: MissionStatusProps) => (
    <span className={[styles.status, classes[status]].filter(Boolean).join(" ")} {...inspect}>
        {missionStatusLabels[status]}
    </span>
);
