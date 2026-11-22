import type { Input } from "./input";

const ACCELERATION = 1800;
const MAX_SPEED = 560;
const DRAG = 2.5;
const SCROLL_EDGE = 96;
const BOOST_SPEED = 1.8;
const BOOST_ACCELERATION = 1.5;
const BOOST_DURATION = 1.5;
const BOOST_RECHARGE = 3;

export const TAKEOFF_SPEED = 480;
export const TILT = 0.035;

export interface Size {
    width: number;
    height: number;
}

export interface Flight {
    x: number;
    y: number;
    vx: number;
    vy: number;
    aimX: number;
    aimY: number;
    cooldown: number;
    wreck: number;
    warp: number;
    emerge: number;
    pulled: boolean;
    energy: number;
    exhausted: boolean;
    boosting: boolean;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const createFlight = (dock: DOMRect, size: Size): Flight => ({
    x: dock.left + dock.width / 2 - size.width / 2,
    y: dock.top + dock.height / 2 - size.height / 2,
    vx: 0,
    vy: -TAKEOFF_SPEED,
    aimX: 0,
    aimY: -1,
    cooldown: 0,
    wreck: 0,
    warp: 0,
    emerge: 0,
    pulled: false,
    energy: BOOST_DURATION,
    exhausted: false,
    boosting: false,
});

const boost = (flight: Flight, input: Input, dt: number) => {
    if (!input.boost) {
        flight.exhausted = false;
    }
    flight.boosting = input.boost && !flight.exhausted && flight.energy > 0;

    if (flight.boosting) {
        flight.energy -= dt;

        if (flight.energy <= 0) {
            flight.energy = 0;
            flight.exhausted = true;
        }
        return;
    }
    flight.energy = Math.min(
        flight.energy + (dt * BOOST_DURATION) / BOOST_RECHARGE,
        BOOST_DURATION,
    );
};

export const steer = (flight: Flight, input: Input, dt: number) => {
    const ax = Number(input.right) - Number(input.left);
    const ay = Number(input.down) - Number(input.up);
    const length = Math.hypot(ax, ay) || 1;

    if (ax !== 0 || ay !== 0) {
        flight.aimX = ax / length;
        flight.aimY = ay / length;
    }
    boost(flight, input, dt);
    const acceleration = ACCELERATION * (flight.boosting ? BOOST_ACCELERATION : 1);
    flight.vx += (ax / length) * acceleration * dt;
    flight.vy += (ay / length) * acceleration * dt;
};

export const move = (flight: Flight, size: Size, dt: number) => {
    const damping = Math.exp(-DRAG * dt);
    flight.vx *= damping;
    flight.vy *= damping;
    const speed = Math.hypot(flight.vx, flight.vy);
    const limit = flight.boosting ? MAX_SPEED * BOOST_SPEED : Math.max(MAX_SPEED, speed * damping);

    if (speed > limit) {
        flight.vx *= limit / speed;
        flight.vy *= limit / speed;
    }

    const maxX = window.innerWidth - size.width;
    const maxY = window.innerHeight - size.height;
    flight.x = clamp(flight.x + flight.vx * dt, 0, maxX);

    if (flight.x === 0 || flight.x === maxX) {
        flight.vx = 0;
    }

    const nextY = flight.y + flight.vy * dt;
    const scrollTop = SCROLL_EDGE;
    const scrollBottom = maxY - SCROLL_EDGE;

    if (nextY < scrollTop && flight.vy < 0 && window.scrollY > 0) {
        window.scrollBy({ top: nextY - scrollTop, behavior: "instant" });
        flight.y = Math.max(flight.y, scrollTop);
    } else if (
        nextY > scrollBottom &&
        flight.vy > 0 &&
        window.scrollY + window.innerHeight < document.documentElement.scrollHeight
    ) {
        window.scrollBy({ top: nextY - scrollBottom, behavior: "instant" });
        flight.y = Math.min(flight.y, scrollBottom);
    } else {
        flight.y = clamp(nextY, 0, maxY);

        if (flight.y === 0 || flight.y === maxY) {
            flight.vy = 0;
        }
    }
};
