"use client";

import {
    FlyingSaucer,
    type Aim,
    type FleetShip,
    type ShipPosition,
} from "@ufd/ui/features/flying-saucer/FlyingSaucer";
import type { ConvexClient } from "convex/browser";
import type { FunctionReturnType } from "convex/server";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { api } from "@/convex/_generated/api";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL;
const SEND_INTERVAL_MS = 200;
const HEARTBEAT_MS = 5000;
const LOST_SIGNAL_MS = 12_000;
const REFRESH_MS = 2000;
const NAME_KEY = "ufd:pilot-name";

type Ship = FunctionReturnType<typeof api.ships.list>[number];

interface Flight {
    client: ConvexClient;
    shipId: string;
    token: string;
    name: string;
    lastSentAt: number;
    lastSent: ShipPosition | null;
}

interface Signal {
    updatedAt: number;
    seenAt: number;
}

const loadConvex = () => import("convex/browser");

const readName = () => {
    try {
        return localStorage.getItem(NAME_KEY) ?? "";
    } catch {
        return "";
    }
};

const saveName = (name: string) => {
    try {
        localStorage.setItem(NAME_KEY, name);
    } catch {
        return;
    }
};

const subscribeToStorage = (onChange: () => void) => {
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
};

const hasMoved = (from: ShipPosition | null, to: ShipPosition) =>
    !from ||
    from.beam !== to.beam ||
    Math.abs(from.x - to.x) * window.innerWidth > 1 ||
    Math.abs(from.y - to.y) > 1 ||
    Math.abs(from.tilt - to.tilt) > 0.5;

const send = (flight: Flight | null, call: (flight: Flight) => Promise<unknown>) => {
    if (flight) {
        call(flight).catch(() => undefined);
    }
};

export const Fleet = () => {
    const path = usePathname() ?? "/";
    const pathRef = useRef(path);
    const flightRef = useRef<Flight | null>(null);
    const launchRef = useRef(0);
    const [flying, setFlying] = useState(false);
    const [pilots, setPilots] = useState(0);
    const [fleet, setFleet] = useState<FleetShip[]>([]);
    const savedName = useSyncExternalStore(subscribeToStorage, readName, () => "");
    const [hull, setHull] = useState({ damage: 0, destroyed: false });

    useEffect(() => {
        pathRef.current = path;
    }, [path]);

    useEffect(() => {
        if (!CONVEX_URL || flying) {
            return;
        }
        let active = true;
        loadConvex()
            .then(({ ConvexHttpClient }) =>
                new ConvexHttpClient(CONVEX_URL).query(api.ships.count, {}),
            )
            .then((count) => active && setPilots(count))
            .catch(() => undefined);
        return () => {
            active = false;
        };
    }, [flying]);

    const takeoff = useCallback((name: string) => {
        saveName(name);

        if (!CONVEX_URL) {
            return;
        }
        const launch = ++launchRef.current;
        loadConvex()
            .then(({ ConvexClient }) => {
                if (launch !== launchRef.current) {
                    return;
                }
                flightRef.current = {
                    client: new ConvexClient(CONVEX_URL),
                    shipId: crypto.randomUUID(),
                    token: `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", ""),
                    name,
                    lastSentAt: 0,
                    lastSent: null,
                };
                setFlying(true);
            })
            .catch(() => undefined);
    }, []);

    const move = useCallback((position: ShipPosition) => {
        const flight = flightRef.current;
        const now = performance.now();

        if (!flight || now - flight.lastSentAt < SEND_INTERVAL_MS) {
            return;
        }

        if (!hasMoved(flight.lastSent, position) && now - flight.lastSentAt < HEARTBEAT_MS) {
            return;
        }
        flight.lastSentAt = now;
        flight.lastSent = position;
        send(flight, ({ client, shipId, token, name }) =>
            client.mutation(api.ships.move, {
                shipId,
                token,
                path: pathRef.current,
                name,
                ...position,
            }),
        );
    }, []);

    const fire = useCallback((aim: Aim) => {
        send(flightRef.current, ({ client, token }) =>
            client.mutation(api.ships.fire, { token, aimX: aim.x, aimY: aim.y }),
        );
    }, []);

    const hit = useCallback((targetId: string) => {
        send(flightRef.current, ({ client, token }) =>
            client.mutation(api.ships.hit, { token, targetId }),
        );
    }, []);

    const say = useCallback((message: string) => {
        send(flightRef.current, ({ client, token }) =>
            client.mutation(api.ships.say, { token, message }),
        );
    }, []);

    const land = useCallback(() => {
        launchRef.current += 1;
        const flight = flightRef.current;

        if (!flight) {
            return;
        }
        flightRef.current = null;
        setFlying(false);
        setHull({ damage: 0, destroyed: false });
        send(flight, ({ client, token }) =>
            client.mutation(api.ships.land, { token }).finally(() => client.close()),
        );
    }, []);

    useEffect(() => {
        const flight = flightRef.current;

        if (!flying || !flight) {
            return;
        }

        const signals = new Map<string, Signal>();
        let ships: Ship[] = [];

        const refresh = () => {
            const lost = Date.now() - LOST_SIGNAL_MS;
            setFleet(
                ships.filter(
                    (ship) =>
                        ship.id !== flight.shipId && (signals.get(ship.id)?.seenAt ?? 0) > lost,
                ),
            );
        };

        const unsubscribe = flight.client.onUpdate(api.ships.list, { path }, (result) => {
            const now = Date.now();
            const latest = Math.max(...result.map((ship) => ship.updatedAt));
            for (const ship of result) {
                const signal = signals.get(ship.id);

                if (signal?.updatedAt === ship.updatedAt) {
                    continue;
                }
                const fresh = signal || latest - ship.updatedAt < LOST_SIGNAL_MS;
                signals.set(ship.id, { updatedAt: ship.updatedAt, seenAt: fresh ? now : 0 });
            }
            ships = result;
            const own = result.find((ship) => ship.id === flight.shipId);
            setHull({ damage: own?.damage ?? 0, destroyed: own?.destroyed ?? false });
            refresh();
        });
        const timer = setInterval(refresh, REFRESH_MS);
        window.addEventListener("pagehide", land);

        return () => {
            unsubscribe();
            clearInterval(timer);
            window.removeEventListener("pagehide", land);
            setFleet([]);
        };
    }, [flying, path, land]);

    if (!CONVEX_URL) {
        return <FlyingSaucer defaultName={savedName} onTakeoff={takeoff} />;
    }

    return (
        <FlyingSaucer
            pilots={pilots}
            fleet={fleet}
            defaultName={savedName}
            onTakeoff={takeoff}
            damage={hull.damage}
            destroyed={hull.destroyed}
            onMove={move}
            onFire={fire}
            onHit={hit}
            onSay={say}
            onLand={land}
        />
    );
};
