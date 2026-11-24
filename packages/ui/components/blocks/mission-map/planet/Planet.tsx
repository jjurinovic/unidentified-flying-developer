import styles from "./Planet.module.scss";

export type PlanetType = "rocky" | "gas" | "ice" | "ringed";

export type MissionStatusValue = "completed" | "in-orbit" | "crashed";

interface PlanetProps {
    type: PlanetType;
    status: MissionStatusValue;
    size?: "md" | "lg";
}

const statusClass: Record<MissionStatusValue, string | undefined> = {
    completed: undefined,
    "in-orbit": styles.inOrbit,
    crashed: styles.crashed,
};

export const Planet = ({ type, status, size = "md" }: PlanetProps) => (
    <span
        aria-hidden="true"
        className={[styles.planet, styles[type], styles[size], statusClass[status]]
            .filter(Boolean)
            .join(" ")}
    />
);
