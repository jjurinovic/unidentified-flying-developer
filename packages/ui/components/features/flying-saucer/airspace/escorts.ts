import type { IncomingShot } from "./combat";
import type { Size } from "./flight";
import type { FleetShip, ShipPosition } from "../FlyingSaucer";

const FLEET_SMOOTHING = 10;
const PENDING_HIT_MS = 1500;
const HULL_HITS = 2;

type EscortTarget = Omit<FleetShip, "id">;

export interface Escort extends ShipPosition {
    target: EscortTarget;
    hitAt: number;
    localHits: number;
}

export const hueOf = (id: string) =>
    [...id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 360, 0);

const damageOf = (escort: Escort, now: number) =>
    (escort.target.damage ?? 0) + (now - escort.hitAt < PENDING_HIT_MS ? escort.localHits : 0);

export const isWrecked = (escort: Escort, now: number) =>
    Boolean(escort.target.destroyed) || damageOf(escort, now) >= HULL_HITS;

export const hitEscort = (escort: Escort, now: number) => {
    escort.localHits = now - escort.hitAt < PENDING_HIT_MS ? escort.localHits + 1 : 1;
    escort.hitAt = now;
};

export const syncEscorts = (
    escorts: Map<string, Escort>,
    fleet: FleetShip[],
    onShot: (shot: IncomingShot) => void,
) => {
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
            onShot({ owner: id, aim: { x: target.shot.aimX, y: target.shot.aimY } });
        }

        if (target.damage !== escort.target.damage) {
            escort.localHits = 0;
        }
        escort.target = target;
    }
};

export const steerEscorts = (
    escorts: Map<string, Escort>,
    elements: Map<string, HTMLElement>,
    size: Size,
    dt: number,
) => {
    const now = performance.now();
    const smoothing = 1 - Math.exp(-FLEET_SMOOTHING * dt);
    for (const [id, escort] of escorts) {
        const jumped = Math.abs(escort.target.y - escort.y) > window.innerHeight;
        const blend = jumped ? 1 : smoothing;
        escort.x += (escort.target.x - escort.x) * blend;
        escort.y += (escort.target.y - escort.y) * blend;
        escort.tilt += (escort.target.tilt - escort.tilt) * blend;
        escort.beam = escort.target.beam;
        const element = elements.get(id);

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
