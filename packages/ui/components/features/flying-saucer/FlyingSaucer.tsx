"use client";

import { lazy, Suspense, useRef, useState } from "react";
import { Ufo } from "../../primitives/ufo/Ufo";
import { Briefing } from "./briefing/Briefing";
import styles from "./FlyingSaucer.module.scss";

const loadAirspace = () => import("./airspace/Airspace");

const Airspace = lazy(() => loadAirspace().then((module) => ({ default: module.Airspace })));

type Phase = "docked" | "flying";

export interface ShipPosition {
    x: number;
    y: number;
    tilt: number;
    beam: boolean;
}

export interface Aim {
    x: number;
    y: number;
}

export interface ShipShot {
    at: number;
    aimX: number;
    aimY: number;
}

export interface ShipMessage {
    text: string;
    at: number;
}

export interface FleetShip extends ShipPosition {
    id: string;
    name?: string;
    shot?: ShipShot;
    damage?: number;
    destroyed?: boolean;
    message?: ShipMessage;
}

interface FlyingSaucerProps {
    pilots?: number;
    fleet?: FleetShip[];
    defaultName?: string;
    damage?: number;
    destroyed?: boolean;
    onTakeoff?: (name: string) => void;
    onMove?: (position: ShipPosition) => void;
    onFire?: (aim: Aim) => void;
    onHit?: (id: string) => void;
    onSay?: (message: string) => void;
    onLand?: () => void;
}

export const FlyingSaucer = ({
    pilots = 0,
    fleet = [],
    defaultName = "",
    damage = 0,
    destroyed = false,
    onTakeoff,
    onMove,
    onFire,
    onHit,
    onSay,
    onLand,
}: FlyingSaucerProps) => {
    const launcherRef = useRef<HTMLButtonElement>(null);
    const [phase, setPhase] = useState<Phase>("docked");
    const [briefing, setBriefing] = useState(false);
    const [name, setName] = useState("");

    const openBriefing = () => {
        if (phase === "flying") {
            setPhase("docked");
            return;
        }

        if (!name) {
            setName(defaultName);
        }
        void loadAirspace();
        setBriefing(true);
    };

    const fly = () => {
        setBriefing(false);
        setPhase("flying");
    };

    return (
        <div className={styles.flyingSaucer} data-phase={phase}>
            <button
                ref={launcherRef}
                type="button"
                className={styles.launcher}
                aria-haspopup={phase === "docked" ? "dialog" : undefined}
                onClick={openBriefing}
            >
                {phase === "docked" ? (
                    <>
                        <span className={styles.dockedShip}>
                            <Ufo />
                        </span>
                        <span className={styles.visuallyHidden}>
                            Take the wheel
                            {pilots > 0 &&
                                `, ${pilots} ${pilots === 1 ? "pilot" : "pilots"} flying`}
                        </span>
                        {pilots > 0 && (
                            <span className={styles.badge} aria-hidden="true">
                                {pilots}
                            </span>
                        )}
                    </>
                ) : (
                    <span className={styles.land}>Land</span>
                )}
            </button>

            <Briefing
                open={briefing}
                name={name}
                pilots={pilots}
                onNameChange={setName}
                onFly={fly}
                onClose={() => setBriefing(false)}
            />

            {phase === "flying" && (
                <Suspense>
                    <Airspace
                        launcherRef={launcherRef}
                        pilotName={name.trim()}
                        fleet={fleet}
                        damage={damage}
                        destroyed={destroyed}
                        onTakeoff={onTakeoff}
                        onMove={onMove}
                        onFire={onFire}
                        onHit={onHit}
                        onSay={onSay}
                        onLand={onLand}
                        onDock={() => setPhase("docked")}
                    />
                </Suspense>
            )}
        </div>
    );
};
