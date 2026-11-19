"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Ufo } from "../call-to-action/ufo/Ufo";
import styles from "./FlyingSaucer.module.scss";

const ACCELERATION = 1800;
const MAX_SPEED = 560;
const DRAG = 2.5;
const TAKEOFF_SPEED = 480;
const TILT = 0.035;
const SCROLL_EDGE = 96;
const BEAM_LENGTH = 240;
const BEAM_SAMPLE_INTERVAL = 0.1;
const FLEET_SMOOTHING = 10;
const FIRE_COOLDOWN = 0.3;
const SHOT_SPEED = 900;
const SHOT_LIFETIME = 1;
const HULL_RADIUS_X = 0.45;
const HULL_RADIUS_Y = 0.5;
const HULL_HITS = 2;
const WRECK_DURATION = 0.7;
const PENDING_HIT_MS = 1500;
const NAME_LENGTH = 20;
const ABDUCTABLE =
    "h1, h2, h3, h4, p, li, img, svg, a, button, blockquote, figure, time, dt, dd, label";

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

type EscortTarget = Omit<FleetShip, "id">;

interface Escort extends ShipPosition {
    target: EscortTarget;
    hitAt: number;
    localHits: number;
}

interface Shot {
    element: HTMLElement;
    owner: string | null;
    x: number;
    y: number;
    vx: number;
    vy: number;
    age: number;
}

interface IncomingShot {
    owner: string;
    aim: Aim;
}

type Action = "left" | "right" | "up" | "down" | "beam" | "fire";

const KEYS: Record<string, Action> = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    Space: "beam",
    KeyX: "fire",
};

const isEditable = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const lift = (element: Element) =>
    element.animate(
        [
            { translate: "0 0", rotate: "0deg" },
            { translate: "0 -6px", rotate: "-1.5deg" },
            { translate: "0 -10px", rotate: "1.5deg" },
        ],
        {
            duration: 700,
            iterations: Infinity,
            direction: "alternate",
            easing: "ease-in-out",
            composite: "add",
        },
    );

const hueOf = (id: string) =>
    [...id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 360, 0);

const drop = (element: Element, animation: Animation) => {
    animation.cancel();
    element.animate([{ translate: "0 -10px" }, { translate: "0 0" }], {
        duration: 400,
        easing: "cubic-bezier(0.3, 1.6, 0.6, 1)",
        composite: "add",
    });
};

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
        const escorts = escortsRef.current;
        const ids = new Set(fleet.map((ship) => ship.id));
        for (const id of escorts.keys()) {
            if (!ids.has(id)) {
                escorts.delete(id);
            }
        }
        for (const { id, ...target } of fleet) {
            const escort = escorts.get(id);
            if (!escort) {
                const { x, y, tilt, beam } = target;
                escorts.set(id, { x, y, tilt, beam, target, hitAt: -Infinity, localHits: 0 });
                continue;
            }
            if (target.shot && target.shot.at !== escort.target.shot?.at) {
                incomingShotsRef.current.push({
                    owner: id,
                    aim: { x: target.shot.aimX, y: target.shot.aimY },
                });
            }
            if (target.damage !== escort.target.damage) {
                escort.localHits = 0;
            }
            escort.target = target;
        }
    }, [fleet]);

    useEffect(() => {
        const root = rootRef.current;
        const ship = shipRef.current;
        const launcher = launcherRef.current;
        const layer = shotsRef.current;
        if (phase !== "flying" || !root || !ship || !launcher || !layer) {
            return;
        }

        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        const size = ship.getBoundingClientRect();
        const state = {
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            sampleTimer: 0,
            aimX: 0,
            aimY: -1,
            cooldown: 0,
            wreck: 0,
        };
        const input: Record<Action, boolean> = {
            left: false,
            right: false,
            up: false,
            down: false,
            beam: false,
            fire: false,
        };
        const abducted = new Map<Element, Animation>();
        let shots: Shot[] = [];
        incomingShotsRef.current = [];

        const dock = launcher.getBoundingClientRect();
        state.x = dock.left + dock.width / 2 - size.width / 2;
        state.y = dock.top + dock.height / 2 - size.height / 2;
        state.vy = -TAKEOFF_SPEED;

        const damageOf = (escort: Escort, now: number) =>
            (escort.target.damage ?? 0) +
            (now - escort.hitAt < PENDING_HIT_MS ? escort.localHits : 0);

        const isWrecked = (escort: Escort, now: number) =>
            Boolean(escort.target.destroyed) || damageOf(escort, now) >= HULL_HITS;

        const touchesHull = (shot: Shot, x: number, y: number) =>
            ((shot.x - x) / (size.width * HULL_RADIUS_X)) ** 2 +
                ((shot.y - y) / (size.height * HULL_RADIUS_Y)) ** 2 <
            1;

        const spawnShot = (owner: string | null, x: number, y: number, aim: Aim) => {
            const element = document.createElement("span");
            element.className = styles.shot ?? "";
            if (owner) {
                element.style.setProperty("--hue", `${hueOf(owner)}deg`);
            }
            element.style.rotate = `${Math.atan2(aim.y, aim.x)}rad`;
            layer.append(element);
            shots.push({
                element,
                owner,
                x,
                y,
                vx: aim.x * SHOT_SPEED,
                vy: aim.y * SHOT_SPEED,
                age: 0,
            });
        };

        const strike = (shot: Shot, now: number) => {
            if (shot.owner !== null) {
                return (
                    state.wreck <= 0 &&
                    touchesHull(
                        shot,
                        state.x + size.width / 2,
                        state.y + size.height / 2 + window.scrollY,
                    )
                );
            }
            for (const [id, escort] of escortsRef.current) {
                if (
                    !isWrecked(escort, now) &&
                    touchesHull(shot, escort.x * window.innerWidth, escort.y)
                ) {
                    escort.localHits =
                        now - escort.hitAt < PENDING_HIT_MS ? escort.localHits + 1 : 1;
                    escort.hitAt = now;
                    callbacksRef.current.onHit?.(id);
                    return true;
                }
            }
            return false;
        };

        const updateShots = (dt: number) => {
            const now = performance.now();
            for (const { owner, aim } of incomingShotsRef.current.splice(0)) {
                const escort = escortsRef.current.get(owner);
                if (escort && !isWrecked(escort, now)) {
                    spawnShot(owner, escort.x * window.innerWidth, escort.y, aim);
                }
            }
            shots = shots.filter((shot) => {
                shot.age += dt;
                shot.x += shot.vx * dt;
                shot.y += shot.vy * dt;
                if (
                    shot.age > SHOT_LIFETIME ||
                    shot.x < 0 ||
                    shot.x > window.innerWidth ||
                    strike(shot, now)
                ) {
                    shot.element.remove();
                    return false;
                }
                shot.element.style.translate = `${shot.x}px ${shot.y - window.scrollY}px`;
                return true;
            });
        };

        const release = (keep: Set<Element> = new Set()) => {
            for (const [element, animation] of abducted) {
                if (!keep.has(element)) {
                    drop(element, animation);
                    abducted.delete(element);
                }
            }
        };

        const sampleBeam = () => {
            const targets = new Set<Element>();
            const centerX = state.x + size.width / 2;
            const top = state.y + size.height;
            for (let offset = 24; offset <= BEAM_LENGTH; offset += 36) {
                const spread = (offset / BEAM_LENGTH) * size.width * 0.4;
                for (const x of [centerX - spread, centerX, centerX + spread]) {
                    const hit = document.elementFromPoint(x, top + offset)?.closest(ABDUCTABLE);
                    if (
                        hit &&
                        !root.contains(hit) &&
                        hit.getBoundingClientRect().height < window.innerHeight * 0.6
                    ) {
                        targets.add(hit);
                    }
                }
            }
            release(targets);
            for (const target of targets) {
                if (!abducted.has(target)) {
                    abducted.set(target, lift(target));
                }
            }
        };

        const update = (dt: number) => {
            if (pilotRef.current.destroyed && state.wreck <= 0) {
                state.wreck = WRECK_DURATION;
                release();
            }
            if (state.wreck > 0) {
                state.wreck -= dt;
                if (state.wreck <= 0) {
                    setPhase("docked");
                }
                return;
            }

            const ax = Number(input.right) - Number(input.left);
            const ay = Number(input.down) - Number(input.up);
            const length = Math.hypot(ax, ay) || 1;
            if (ax !== 0 || ay !== 0) {
                state.aimX = ax / length;
                state.aimY = ay / length;
            }
            state.vx += (ax / length) * ACCELERATION * dt;
            state.vy += (ay / length) * ACCELERATION * dt;
            const damping = Math.exp(-DRAG * dt);
            state.vx *= damping;
            state.vy *= damping;
            const speed = Math.hypot(state.vx, state.vy);
            if (speed > MAX_SPEED) {
                state.vx *= MAX_SPEED / speed;
                state.vy *= MAX_SPEED / speed;
            }

            const maxX = window.innerWidth - size.width;
            const maxY = window.innerHeight - size.height;
            state.x = clamp(state.x + state.vx * dt, 0, maxX);
            if (state.x === 0 || state.x === maxX) {
                state.vx = 0;
            }

            const nextY = state.y + state.vy * dt;
            const scrollTop = SCROLL_EDGE;
            const scrollBottom = maxY - SCROLL_EDGE;
            if (nextY < scrollTop && state.vy < 0 && window.scrollY > 0) {
                window.scrollBy({ top: nextY - scrollTop, behavior: "instant" });
                state.y = Math.max(state.y, scrollTop);
            } else if (
                nextY > scrollBottom &&
                state.vy > 0 &&
                window.scrollY + window.innerHeight < document.documentElement.scrollHeight
            ) {
                window.scrollBy({ top: nextY - scrollBottom, behavior: "instant" });
                state.y = Math.min(state.y, scrollBottom);
            } else {
                state.y = clamp(nextY, 0, maxY);
                if (state.y === 0 || state.y === maxY) {
                    state.vy = 0;
                }
            }

            if (input.beam) {
                state.sampleTimer -= dt;
                if (state.sampleTimer <= 0) {
                    sampleBeam();
                    state.sampleTimer = BEAM_SAMPLE_INTERVAL;
                }
            } else if (abducted.size > 0) {
                release();
            }

            state.cooldown -= dt;
            if (input.fire && state.cooldown <= 0) {
                state.cooldown = FIRE_COOLDOWN;
                const aim = { x: state.aimX, y: state.aimY };
                spawnShot(
                    null,
                    state.x + size.width / 2,
                    state.y + size.height / 2 + window.scrollY,
                    aim,
                );
                callbacksRef.current.onFire?.(aim);
            }
        };

        const steerEscorts = (dt: number) => {
            const now = performance.now();
            const blend = 1 - Math.exp(-FLEET_SMOOTHING * dt);
            for (const [id, escort] of escortsRef.current) {
                escort.x += (escort.target.x - escort.x) * blend;
                escort.y += (escort.target.y - escort.y) * blend;
                escort.tilt += (escort.target.tilt - escort.tilt) * blend;
                escort.beam = escort.target.beam;
                const element = escortElementsRef.current.get(id);
                if (!element) {
                    continue;
                }
                const left = escort.x * window.innerWidth - size.width / 2;
                const top = escort.y - window.scrollY - size.height / 2;
                element.style.transform = `translate3d(${left}px, ${top}px, 0) rotate(${escort.tilt}deg)`;
                const wrecked = isWrecked(escort, now);
                element.toggleAttribute("data-beam", escort.beam && !wrecked);
                element.toggleAttribute("data-damaged", damageOf(escort, now) > 0);
                element.toggleAttribute("data-destroyed", wrecked);
            }
        };

        const draw = () => {
            const tilt = state.vx * TILT;
            const wrecked = state.wreck > 0;
            ship.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) rotate(${tilt}deg)`;
            ship.toggleAttribute("data-beam", input.beam && !wrecked);
            ship.toggleAttribute("data-damaged", pilotRef.current.damage > 0);
            ship.toggleAttribute("data-destroyed", wrecked);
            if (wrecked) {
                return;
            }
            callbacksRef.current.onMove?.({
                x: (state.x + size.width / 2) / window.innerWidth,
                y: state.y + size.height / 2 + window.scrollY,
                tilt,
                beam: input.beam,
            });
        };

        const onKey = (event: KeyboardEvent) => {
            if (isEditable(event.target)) {
                return;
            }
            if (event.code === "Escape") {
                setPhase("docked");
                return;
            }
            const action = KEYS[event.code];
            if (!action) {
                return;
            }
            event.preventDefault();
            input[action] = event.type === "keydown";
            if (action === "beam") {
                state.sampleTimer = 0;
            }
        };
        const resetInput = () => {
            for (const action of Object.keys(input) as Action[]) {
                input[action] = false;
            }
        };

        window.addEventListener("keydown", onKey);
        window.addEventListener("keyup", onKey);
        window.addEventListener("blur", resetInput);

        let frame = 0;
        let last = performance.now();
        const loop = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            update(dt);
            steerEscorts(dt);
            updateShots(dt);
            last = now;
            draw();
            frame = requestAnimationFrame(loop);
        };
        callbacksRef.current.onTakeoff?.(pilotRef.current.name);
        draw();
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("keyup", onKey);
            window.removeEventListener("blur", resetInput);
            release();
            for (const shot of shots) {
                shot.element.remove();
            }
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
                        interesting. It all comes back down, promise. Other pilots are fair game:
                        two hits and they are gone.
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
                    <div ref={shotsRef} className={styles.shots} aria-hidden="true" />
                    <div ref={shipRef} className={styles.ship} aria-hidden="true">
                        <span className={styles.beam} />
                        <Ufo />
                        <span className={styles.explosion} />
                        <span className={styles.name}>{pilotName}</span>
                    </div>
                </>
            )}
        </div>
    );
};
