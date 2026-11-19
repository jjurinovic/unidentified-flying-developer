import { v } from "convex/values";
import { mutation, query, type MutationCtx } from "./_generated/server";

const STALE_MS = 30_000;
const MAX_SHIPS_PER_PAGE = 20;
const MAX_PILOTS = 99;
const MAX_TILT = 30;
const MAX_Y = 1_000_000;
const FIRE_COOLDOWN_MS = 200;
const SHOT_TRAVEL_MS = 2000;
const SHOT_RANGE = 1600;
const HULL_HITS = 2;
const NAME_LENGTH = 20;

const clamp = (value: number, min: number, max: number) =>
    Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

const findShip = (ctx: MutationCtx, shipId: string) =>
    ctx.db
        .query("ships")
        .withIndex("by_ship", (q) => q.eq("shipId", shipId))
        .unique();

export const list = query({
    args: { path: v.string() },
    handler: async (ctx, { path }) => {
        const ships = await ctx.db
            .query("ships")
            .withIndex("by_path", (q) => q.eq("path", path))
            .take(MAX_SHIPS_PER_PAGE);

        return ships.map(
            ({
                shipId,
                name,
                x,
                y,
                tilt,
                beam,
                firedAt,
                aimX,
                aimY,
                damage,
                destroyedAt,
                updatedAt,
            }) => ({
                shipId,
                name: name ?? "",
                x,
                y,
                tilt,
                beam,
                shot:
                    firedAt !== undefined && aimX !== undefined && aimY !== undefined
                        ? { at: firedAt, aimX, aimY }
                        : undefined,
                damage: damage ?? 0,
                destroyed: destroyedAt !== undefined,
                updatedAt,
            }),
        );
    },
});

export const count = query({
    args: {},
    handler: async (ctx) => {
        const ships = await ctx.db
            .query("ships")
            .withIndex("by_updated", (q) => q.gte("updatedAt", Date.now() - STALE_MS))
            .take(MAX_PILOTS);

        return ships.length;
    },
});

export const move = mutation({
    args: {
        shipId: v.string(),
        path: v.string(),
        name: v.string(),
        x: v.number(),
        y: v.number(),
        tilt: v.number(),
        beam: v.boolean(),
    },
    handler: async (ctx, { shipId, path, name, x, y, tilt, beam }) => {
        const pilot = name.trim().slice(0, NAME_LENGTH);
        if (!pilot || shipId.length > 64 || path.length > 256 || !path.startsWith("/")) {
            return;
        }

        const now = Date.now();
        const position = {
            path,
            name: pilot,
            x: clamp(x, 0, 1),
            y: clamp(y, 0, MAX_Y),
            tilt: clamp(tilt, -MAX_TILT, MAX_TILT),
            beam,
            updatedAt: now,
        };
        const ship = await findShip(ctx, shipId);

        if (ship) {
            if (ship.destroyedAt === undefined) {
                await ctx.db.patch(ship._id, position);
            }
            return;
        }

        const stale = await ctx.db
            .query("ships")
            .withIndex("by_updated", (q) => q.lt("updatedAt", now - STALE_MS))
            .take(MAX_SHIPS_PER_PAGE);
        for (const { _id } of stale) {
            await ctx.db.delete(_id);
        }

        await ctx.db.insert("ships", { shipId, ...position });
    },
});

export const fire = mutation({
    args: { shipId: v.string(), aimX: v.number(), aimY: v.number() },
    handler: async (ctx, { shipId, aimX, aimY }) => {
        const ship = await findShip(ctx, shipId);
        const now = Date.now();
        const length = Math.hypot(aimX, aimY);

        if (
            !ship ||
            ship.destroyedAt !== undefined ||
            !Number.isFinite(length) ||
            length === 0 ||
            now - (ship.firedAt ?? 0) < FIRE_COOLDOWN_MS
        ) {
            return;
        }

        await ctx.db.patch(ship._id, { firedAt: now, aimX: aimX / length, aimY: aimY / length });
    },
});

export const hit = mutation({
    args: { shipId: v.string(), targetId: v.string() },
    handler: async (ctx, { shipId, targetId }) => {
        if (shipId === targetId) {
            return;
        }

        const [shooter, target] = await Promise.all([
            findShip(ctx, shipId),
            findShip(ctx, targetId),
        ]);
        const now = Date.now();

        if (
            !shooter ||
            !target ||
            shooter.destroyedAt !== undefined ||
            target.destroyedAt !== undefined ||
            shooter.path !== target.path ||
            now - (shooter.firedAt ?? 0) > SHOT_TRAVEL_MS ||
            Math.abs(shooter.y - target.y) > SHOT_RANGE
        ) {
            return;
        }

        const damage = (target.damage ?? 0) + 1;
        await ctx.db.patch(
            target._id,
            damage >= HULL_HITS ? { damage, destroyedAt: now } : { damage },
        );
    },
});

export const land = mutation({
    args: { shipId: v.string() },
    handler: async (ctx, { shipId }) => {
        const ship = await findShip(ctx, shipId);

        if (ship) {
            await ctx.db.delete(ship._id);
        }
    },
});
