"use client";

import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type FormEvent,
    type KeyboardEvent,
    type RefObject,
} from "react";
import { Ufo } from "../../../primitives/ufo/Ufo";
import type { Aim, FleetShip, ShipMessage, ShipPosition } from "../FlyingSaucer";
import { createBeam } from "./beam";
import { createBlackHole } from "./blackHole";
import { createCombat, WRECK_DURATION, type IncomingShot } from "./combat";
import { hueOf, steerEscorts, syncEscorts, type Escort } from "./escorts";
import { createFlight, move, steer, TILT } from "./flight";
import { bindInput, createInput } from "./input";
import styles from "./Airspace.module.scss";

const MESSAGE_LENGTH = 60;

interface AirspaceProps {
    launcherRef: RefObject<HTMLElement | null>;
    pilotName: string;
    fleet?: FleetShip[];
    damage?: number;
    destroyed?: boolean;
    onTakeoff?: (name: string) => void;
    onMove?: (position: ShipPosition) => void;
    onFire?: (aim: Aim) => void;
    onHit?: (id: string) => void;
    onSay?: (message: string) => void;
    onLand?: () => void;
    onDock: () => void;
}

export const Airspace = ({
    launcherRef,
    pilotName,
    fleet = [],
    damage = 0,
    destroyed = false,
    onTakeoff,
    onMove,
    onFire,
    onHit,
    onSay,
    onLand,
    onDock,
}: AirspaceProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const shipRef = useRef<HTMLDivElement>(null);
    const shotsRef = useRef<HTMLDivElement>(null);
    const holeRef = useRef<HTMLDivElement>(null);
    const holeTrackRef = useRef<HTMLDivElement>(null);
    const callbacksRef = useRef({ onTakeoff, onMove, onFire, onHit, onLand, onDock });
    const pilotRef = useRef({ name: pilotName, damage, destroyed });
    const escortsRef = useRef(new Map<string, Escort>());
    const escortElementsRef = useRef(new Map<string, HTMLElement>());
    const incomingShotsRef = useRef<IncomingShot[]>([]);
    const [composing, setComposing] = useState(false);
    const [message, setMessage] = useState<ShipMessage>();

    useEffect(() => {
        callbacksRef.current = { onTakeoff, onMove, onFire, onHit, onLand, onDock };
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

        if (!root || !ship || !launcher || !layer || !hole || !holeTrack) {
            return;
        }

        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        const size = ship.getBoundingClientRect();
        const flight = createFlight(launcher.getBoundingClientRect(), size);
        const input = createInput();
        const beam = createBeam([root, launcher], size);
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
                    callbacksRef.current.onDock();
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
            onEscape: () => callbacksRef.current.onDock(),
            onEnter: () => setComposing(!pilotRef.current.destroyed),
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
    }, [launcherRef]);

    const say = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const text = new FormData(event.currentTarget).get("message")?.toString().trim();
        setComposing(false);

        if (text && !destroyed) {
            setMessage({ text, at: Date.now() });
            onSay?.(text);
        }
    };

    const cancelOnEscape = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            setComposing(false);
        }
    };

    return (
        <div ref={rootRef} className={styles.airspace}>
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
                    {escort.message && (
                        <span key={escort.message.at} className={styles.message}>
                            {escort.message.text}
                        </span>
                    )}
                </div>
            ))}
            <div ref={holeTrackRef} className={styles.holeTrack} aria-hidden="true">
                <div ref={holeRef} className={styles.blackHole} />
            </div>
            <div ref={shotsRef} className={styles.shots} aria-hidden="true" />
            <div ref={shipRef} className={styles.ship}>
                <span className={styles.beam} />
                <span className={styles.flash} />
                <span className={styles.trail} />
                <Ufo />
                <span className={styles.explosion} />
                <span className={styles.name} aria-hidden="true">
                    {pilotName}
                </span>
                {message && !composing && (
                    <span key={message.at} className={styles.message} aria-hidden="true">
                        {message.text}
                    </span>
                )}
                {composing && (
                    <form className={styles.composer} onSubmit={say}>
                        <input
                            name="message"
                            className={styles.composerInput}
                            aria-label="Message to other pilots"
                            maxLength={MESSAGE_LENGTH}
                            autoComplete="off"
                            enterKeyHint="send"
                            autoFocus
                            onKeyDown={cancelOnEscape}
                            onBlur={() => setComposing(false)}
                        />
                    </form>
                )}
            </div>
        </div>
    );
};
