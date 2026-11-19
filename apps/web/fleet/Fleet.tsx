"use client";

import {
    FlyingSaucer,
    type FleetShip,
    type ShipPosition,
} from "@ufd/ui/flying-saucer/FlyingSaucer";
import { ConvexClient, ConvexHttpClient } from "convex/browser";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/convex/_generated/api";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL;
const SEND_INTERVAL_MS = 200;
const HEARTBEAT_MS = 5000;
const LOST_SIGNAL_MS = 12_000;
const REFRESH_MS = 2000;

interface Flight {
    client: ConvexClient;
    shipId: string;
    lastSentAt: number;
    lastSent: ShipPosition | null;
}

interface Signal {
    updatedAt: number;
    seenAt: number;
}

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

    const takeoff = useCallback(() => {
        if (!CONVEX_URL) {
            return;
        }
        flightRef.current = {
            client: new ConvexClient(CONVEX_URL),
            shipId: crypto.randomUUID(),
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
                path: pathRef.current,
                ...position,
            })
            .catch(() => undefined);
    }, []);

    const land = useCallback(() => {
        const flight = flightRef.current;
        if (!flight) {
            return;
        }
        flightRef.current = null;
        setFlying(false);
        flight.client
            .mutation(api.ships.land, { shipId: flight.shipId })
            .catch(() => undefined)
            .finally(() => flight.client.close());
    }, []);

    useEffect(() => {
        const flight = flightRef.current;
        if (!flying || !flight) {
            return;
        }

        const signals = new Map<string, Signal>();
        let ships: (ShipPosition & { shipId: string })[] = [];

        const refresh = () => {
            const lost = Date.now() - LOST_SIGNAL_MS;
            setFleet(
                ships
                    .filter(
                        (ship) =>
                            ship.shipId !== flight.shipId &&
                            (signals.get(ship.shipId)?.seenAt ?? 0) > lost,
                    )
                    .map(({ shipId, x, y, tilt, beam }) => ({ id: shipId, x, y, tilt, beam })),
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
        return <FlyingSaucer />;
    }

    return (
        <FlyingSaucer
            pilots={pilots}
            fleet={fleet}
            onTakeoff={takeoff}
            onMove={move}
            onLand={land}
        />
    );
};
