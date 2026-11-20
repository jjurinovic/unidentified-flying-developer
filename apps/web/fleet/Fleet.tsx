"use client";

import {
    FlyingSaucer,
    type Aim,
    type FleetShip,
    type ShipPosition,
} from "@ufd/ui/features/flying-saucer/FlyingSaucer";
import { ConvexClient, ConvexHttpClient } from "convex/browser";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { api } from "@/convex/_generated/api";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL;
const SEND_INTERVAL_MS = 200;
const HEARTBEAT_MS = 5000;
const LOST_SIGNAL_MS = 12_000;
const REFRESH_MS = 2000;
const NAME_KEY = "ufd:pilot-name";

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

export const Fleet = () => {
    const path = usePathname() ?? "/";
    const pathRef = useRef(path);
    const flightRef = useRef<Flight | null>(null);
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
        new ConvexHttpClient(CONVEX_URL)
            .query(api.ships.count, {})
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
        flightRef.current = {
            client: new ConvexClient(CONVEX_URL),
            shipId: crypto.randomUUID(),
            token: `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", ""),
            name,
            lastSentAt: 0,
            lastSent: null,
        };
        setFlying(true);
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
        flight.client
            .mutation(api.ships.move, {
                shipId: flight.shipId,
                token: flight.token,
                path: pathRef.current,
                name: flight.name,
                ...position,
            })
            .catch(() => undefined);
    }, []);

    const fire = useCallback((aim: Aim) => {
        const flight = flightRef.current;
        if (!flight) {
            return;
        }
        flight.client
            .mutation(api.ships.fire, { token: flight.token, aimX: aim.x, aimY: aim.y })
            .catch(() => undefined);
    }, []);

    const hit = useCallback((targetId: string) => {
        const flight = flightRef.current;
        if (!flight) {
            return;
        }
        flight.client
            .mutation(api.ships.hit, { token: flight.token, targetId })
            .catch(() => undefined);
    }, []);

    const land = useCallback(() => {
        const flight = flightRef.current;
        if (!flight) {
            return;
        }
        flightRef.current = null;
        setFlying(false);
        setHull({ damage: 0, destroyed: false });
        flight.client
            .mutation(api.ships.land, { token: flight.token })
            .catch(() => undefined)
            .finally(() => flight.client.close());
    }, []);

    useEffect(() => {
        const flight = flightRef.current;
        if (!flying || !flight) {
            return;
        }

        const signals = new Map<string, Signal>();
        let ships: (ShipPosition & Omit<FleetShip, "id"> & { shipId: string })[] = [];

        const refresh = () => {
            const lost = Date.now() - LOST_SIGNAL_MS;
            setFleet(
                ships
                    .filter(
                        (ship) =>
                            ship.shipId !== flight.shipId &&
                            (signals.get(ship.shipId)?.seenAt ?? 0) > lost,
                    )
                    .map(({ shipId, name, x, y, tilt, beam, shot, damage, destroyed }) => ({
                        id: shipId,
                        name,
                        x,
                        y,
                        tilt,
                        beam,
                        shot,
                        damage,
                        destroyed,
                    })),
            );
        };

        const unsubscribe = flight.client.onUpdate(api.ships.list, { path }, (result) => {
            const now = Date.now();
            const latest = Math.max(...result.map((ship) => ship.updatedAt));
            for (const ship of result) {
                const signal = signals.get(ship.shipId);
                if (signal?.updatedAt === ship.updatedAt) {
                    continue;
                }
                const fresh = signal || latest - ship.updatedAt < LOST_SIGNAL_MS;
                signals.set(ship.shipId, { updatedAt: ship.updatedAt, seenAt: fresh ? now : 0 });
            }
            ships = result;
            const own = result.find((ship) => ship.shipId === flight.shipId);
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
            onLand={land}
        />
    );
};
