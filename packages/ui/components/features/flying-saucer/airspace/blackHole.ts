import { TAKEOFF_SPEED, type Flight, type Size } from "./flight";

const HOLE_INSET_Y = 280;
const HOLE_PULL_RADIUS = 300;
const HOLE_HORIZON = 32;
const HOLE_GRAVITY = 3200;
const HOLE_SWALLOW = 12;
const WARP_DURATION = 0.9;
const EMERGE_DURATION = 0.6;
const EMERGE_HEIGHT = 0.3;

export const createBlackHole = (hole: HTMLElement, size: Size) => {
    const center = () => {
        const bounds = hole.getBoundingClientRect();
        return {
            x: bounds.left + bounds.width / 2,
            y: document.documentElement.scrollHeight - HOLE_INSET_Y - window.scrollY,
        };
    };

    const emerge = (flight: Flight) => {
        const { x } = center();
        window.scrollTo({ top: 0, behavior: "instant" });
        flight.x = x - size.width / 2;
        flight.y = window.innerHeight * EMERGE_HEIGHT - size.height / 2;
        flight.vx = 0;
        flight.vy = TAKEOFF_SPEED;
        flight.emerge = EMERGE_DURATION;
    };

    const warp = (flight: Flight, dt: number) => {
        const { x, y } = center();
        const blend = 1 - Math.exp(-HOLE_SWALLOW * dt);
        flight.x += (x - size.width / 2 - flight.x) * blend;
        flight.y += (y - size.height / 2 - flight.y) * blend;
        flight.warp -= dt;

        if (flight.warp <= 0) {
            emerge(flight);
        }
    };

    const pull = (flight: Flight, dt: number) => {
        const { x, y } = center();
        const dx = x - (flight.x + size.width / 2);
        const dy = y - (flight.y + size.height / 2);
        const distance = Math.hypot(dx, dy);
        flight.pulled = distance < HOLE_PULL_RADIUS;

        if (distance < HOLE_HORIZON) {
            flight.warp = WARP_DURATION;
            flight.pulled = false;
            return;
        }

        if (flight.pulled) {
            const force = HOLE_GRAVITY * (1 - distance / HOLE_PULL_RADIUS) ** 2;
            flight.vx += (dx / distance) * force * dt;
            flight.vy += (dy / distance) * force * dt;
        }
    };

    return { center, warp, pull };
};
