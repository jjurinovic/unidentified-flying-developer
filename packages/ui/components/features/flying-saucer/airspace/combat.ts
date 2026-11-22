import { hitEscort, hueOf, isWrecked, type Escort } from "./escorts";
import type { Flight, Size } from "./flight";
import type { Aim } from "../FlyingSaucer";
import styles from "./Airspace.module.scss";

const FIRE_COOLDOWN = 0.3;
const SHOT_SPEED = 900;
const SHOT_LIFETIME = 1;
const HULL_RADIUS_X = 0.45;
const HULL_RADIUS_Y = 0.5;

export const WRECK_DURATION = 0.7;

interface Shot {
    element: HTMLElement;
    owner: string | null;
    x: number;
    y: number;
    vx: number;
    vy: number;
    age: number;
}

export interface IncomingShot {
    owner: string;
    aim: Aim;
}

interface CombatOptions {
    layer: HTMLElement;
    size: Size;
    escorts: Map<string, Escort>;
    onHit: (id: string) => void;
}

export const createCombat = ({ layer, size, escorts, onHit }: CombatOptions) => {
    let shots: Shot[] = [];

    const touchesHull = (shot: Shot, x: number, y: number) =>
        ((shot.x - x) / (size.width * HULL_RADIUS_X)) ** 2 +
            ((shot.y - y) / (size.height * HULL_RADIUS_Y)) ** 2 <
        1;

    const spawn = (owner: string | null, x: number, y: number, aim: Aim) => {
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

    const strike = (shot: Shot, flight: Flight, now: number) => {
        if (shot.owner !== null) {
            return (
                flight.wreck <= 0 &&
                flight.warp <= 0 &&
                touchesHull(
                    shot,
                    flight.x + size.width / 2,
                    flight.y + size.height / 2 + window.scrollY,
                )
            );
        }
        for (const [id, escort] of escorts) {
            if (
                !isWrecked(escort, now) &&
                touchesHull(shot, escort.x * window.innerWidth, escort.y)
            ) {
                hitEscort(escort, now);
                onHit(id);
                return true;
            }
        }
        return false;
    };

    const fire = (flight: Flight, firing: boolean, dt: number) => {
        flight.cooldown -= dt;

        if (!firing || flight.cooldown > 0) {
            return null;
        }
        flight.cooldown = FIRE_COOLDOWN;
        const aim = { x: flight.aimX, y: flight.aimY };
        spawn(null, flight.x + size.width / 2, flight.y + size.height / 2 + window.scrollY, aim);
        return aim;
    };

    const update = (flight: Flight, incoming: IncomingShot[], dt: number) => {
        const now = performance.now();
        for (const { owner, aim } of incoming.splice(0)) {
            const escort = escorts.get(owner);

            if (escort && !isWrecked(escort, now)) {
                spawn(owner, escort.x * window.innerWidth, escort.y, aim);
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
                strike(shot, flight, now)
            ) {
                shot.element.remove();
                return false;
            }
            shot.element.style.translate = `${shot.x}px ${shot.y - window.scrollY}px`;
            return true;
        });
    };

    const clear = () => {
        for (const shot of shots) {
            shot.element.remove();
        }
    };

    return { fire, update, clear };
};
