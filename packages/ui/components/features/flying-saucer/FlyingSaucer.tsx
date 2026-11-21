"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Ufo } from "../../primitives/ufo/Ufo";
import { createBeam } from "./beam";
import { createBlackHole } from "./blackHole";
import { createCombat, WRECK_DURATION, type IncomingShot } from "./combat";
import { hueOf, steerEscorts, syncEscorts, type Escort } from "./escorts";
import { createFlight, move, steer, TILT } from "./flight";
import { bindInput, createInput } from "./input";
import styles from "./FlyingSaucer.module.scss";

const NAME_LENGTH = 20;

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

export interface FleetShip extends ShipPosition {
    id: string;
    name?: string;
    shot?: ShipShot;
    damage?: number;
    destroyed?: boolean;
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
    onLand,
}: FlyingSaucerProps) => {
    const titleId = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const launcherRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const shipRef = useRef<HTMLDivElement>(null);
    const shotsRef = useRef<HTMLDivElement>(null);
    const holeRef = useRef<HTMLDivElement>(null);
    const holeTrackRef = useRef<HTMLDivElement>(null);
    const [phase, setPhase] = useState<Phase>("docked");
    const [name, setName] = useState("");
    const pilotName = name.trim();
    const callbacksRef = useRef({ onTakeoff, onMove, onFire, onHit, onLand });
    const pilotRef = useRef({ name: "", damage, destroyed });
    const escortsRef = useRef(new Map<string, Escort>());
    const escortElementsRef = useRef(new Map<string, HTMLElement>());
    const incomingShotsRef = useRef<IncomingShot[]>([]);

    useEffect(() => {
        callbacksRef.current = { onTakeoff, onMove, onFire, onHit, onLand };
        pilotRef.current = { name: pilotName, damage, destroyed };
    });

    useEffect(() => {
        syncEscorts(escortsRef.current, fleet, (shot) => {
            incomingShotsRef.current.push(shot);
        });
    }, [fleet]);

    useEffect(() => {
        const root = rootRef.current;
        const ship = shipRef.current;
        const launcher = launcherRef.current;
        const layer = shotsRef.current;
        const hole = holeRef.current;
        const holeTrack = holeTrackRef.current;
        if (phase !== "flying" || !root || !ship || !launcher || !layer || !hole || !holeTrack) {
            return;
        }

        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        const size = ship.getBoundingClientRect();
        const flight = createFlight(launcher.getBoundingClientRect(), size);
        const input = createInput();
        const beam = createBeam(root, size);
        const blackHole = createBlackHole(hole, size);
        const escorts = escortsRef.current;
        const combat = createCombat({
            layer,
            size,
            escorts,
            onHit: (id) => callbacksRef.current.onHit?.(id),
        });
        incomingShotsRef.current = [];

        const update = (dt: number) => {
            if (pilotRef.current.destroyed && flight.wreck <= 0) {
                flight.wreck = WRECK_DURATION;
                flight.warp = 0;
                beam.release();
            }
            if (flight.wreck > 0) {
                flight.wreck -= dt;
                if (flight.wreck <= 0) {
                    setPhase("docked");
                }
                return;
            }
            flight.emerge = Math.max(flight.emerge - dt, 0);
            if (flight.warp > 0) {
                blackHole.warp(flight, dt);
                return;
            }

            steer(flight, input, dt);
            blackHole.pull(flight, dt);
            if (flight.warp > 0) {
                beam.release();
                return;
            }
            move(flight, size, dt);

            if (input.beam && !flight.boosting) {
                beam.update(flight, dt);
            } else {
                beam.release();
            }

            const aim = combat.fire(flight, input.fire, dt);
            if (aim) {
                callbacksRef.current.onFire?.(aim);
            }
        };

        const draw = () => {
            const tilt = flight.vx * TILT;
            const wrecked = flight.wreck > 0;
            const warping = flight.warp > 0;
            const boosting = flight.boosting && !wrecked && !warping;
            holeTrack.style.translate = `0 ${blackHole.center().y}px`;
            hole.toggleAttribute("data-pulling", flight.pulled);
            hole.toggleAttribute("data-feeding", warping);
            ship.style.transform = `translate3d(${flight.x}px, ${flight.y}px, 0) rotate(${tilt}deg)`;
            ship.toggleAttribute("data-beam", input.beam && !wrecked && !warping && !boosting);
            ship.toggleAttribute("data-boosting", boosting);
            ship.toggleAttribute("data-exhausted", flight.exhausted && input.boost);
            ship.style.setProperty(
                "--heading",
                `${Math.atan2(flight.vy, flight.vx) - (tilt * Math.PI) / 180}rad`,
            );
            ship.toggleAttribute("data-warping", warping);
            ship.toggleAttribute("data-emerging", flight.emerge > 0);
            ship.toggleAttribute("data-damaged", pilotRef.current.damage > 0);
            ship.toggleAttribute("data-destroyed", wrecked);
            if (wrecked) {
                return;
            }
            callbacksRef.current.onMove?.({
                x: (flight.x + size.width / 2) / window.innerWidth,
                y: flight.y + size.height / 2 + window.scrollY,
                tilt,
                beam: input.beam,
            });
        };

        const unbindInput = bindInput(input, {
            onEscape: () => setPhase("docked"),
            onBeam: beam.resample,
        });

        let frame = 0;
        let last = performance.now();
        const loop = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            update(dt);
            steerEscorts(escorts, escortElementsRef.current, size, dt);
            combat.update(flight, incomingShotsRef.current, dt);
            last = now;
            draw();
            frame = requestAnimationFrame(loop);
        };
        callbacksRef.current.onTakeoff?.(pilotRef.current.name);
        draw();
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            unbindInput();
            beam.stop();
            combat.clear();
            callbacksRef.current.onLand?.();
        };
    }, [phase]);

    const openBriefing = () => {
        if (phase === "flying") {
            setPhase("docked");
            return;
        }
        if (!name) {
            setName(defaultName);
        }
        dialogRef.current?.showModal();
    };

    const fly = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!pilotName) {
            return;
        }
        dialogRef.current?.close();
        setPhase("flying");
    };

    return (
        <div ref={rootRef} className={styles.flyingSaucer} data-phase={phase}>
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

            <dialog ref={dialogRef} className={styles.briefing} aria-labelledby={titleId}>
                <form onSubmit={fly}>
                    <p className={styles.eyebrow}>Unidentified flying object</p>
                    <h2 id={titleId} className={styles.title}>
                        Take the wheel
                    </h2>
                    <p className={styles.text}>
                        The ship is yours. Fly it around the page and beam up anything that looks
                        interesting. It all comes back, promise. Other pilots are fair game: two
                        hits and they are gone. Mind the black hole at the bottom of the page.
                    </p>
                    {pilots > 0 && (
                        <p className={styles.radar}>
                            {pilots} {pilots === 1 ? "pilot is" : "pilots are"} in the air right
                            now.
                        </p>
                    )}
                    <dl className={styles.controls}>
                        <div>
                            <dt>
                                <kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd>
                            </dt>
                            <dd>Fly</dd>
                        </div>
                        <div>
                            <dt>
                                <kbd>Shift</kbd>
                            </dt>
                            <dd>Warp</dd>
                        </div>
                        <div>
                            <dt>
                                <kbd>Space</kbd>
                            </dt>
                            <dd>Beam up</dd>
                        </div>
                        <div>
                            <dt>
                                <kbd>X</kbd>
                            </dt>
                            <dd>Shoot</dd>
                        </div>
                        <div>
                            <dt>
                                <kbd>Esc</kbd>
                            </dt>
                            <dd>Land</dd>
                        </div>
                    </dl>
                    <label className={styles.field}>
                        <span className={styles.label}>Pilot name</span>
                        <input
                            className={styles.input}
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                            pattern=".*\S.*"
                            maxLength={NAME_LENGTH}
                            autoComplete="nickname"
                            spellCheck={false}
                            autoFocus
                        />
                    </label>
                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.secondary}
                            onClick={() => dialogRef.current?.close()}
                        >
                            Not now
                        </button>
                        <button type="submit" className={styles.primary}>
                            Fly
                        </button>
                    </div>
                </form>
            </dialog>

            {phase === "flying" && (
                <>
                    {fleet.map((escort) => (
                        <div
                            key={escort.id}
                            ref={(element) => {
                                if (element) {
                                    escortElementsRef.current.set(escort.id, element);
                                    return () => {
                                        escortElementsRef.current.delete(escort.id);
                                    };
                                }
                            }}
                            className={`${styles.ship} ${styles.escort}`}
                            style={{ "--hue": `${hueOf(escort.id)}deg` } as CSSProperties}
                            aria-hidden="true"
                        >
                            <span className={styles.beam} />
                            <Ufo />
                            <span className={styles.explosion} />
                            {escort.name && <span className={styles.name}>{escort.name}</span>}
                        </div>
                    ))}
                    <div ref={holeTrackRef} className={styles.holeTrack} aria-hidden="true">
                        <div ref={holeRef} className={styles.blackHole} />
                    </div>
                    <div ref={shotsRef} className={styles.shots} aria-hidden="true" />
                    <div ref={shipRef} className={styles.ship} aria-hidden="true">
                        <span className={styles.beam} />
                        <span className={styles.flash} />
                        <span className={styles.trail} />
                        <Ufo />
                        <span className={styles.explosion} />
                        <span className={styles.name}>{pilotName}</span>
                    </div>
                </>
            )}
        </div>
    );
};
