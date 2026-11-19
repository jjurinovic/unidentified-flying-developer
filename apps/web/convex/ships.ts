import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const STALE_MS = 30_000;
const MAX_SHIPS_PER_PAGE = 20;
const MAX_PILOTS = 99;
const MAX_TILT = 30;
const MAX_Y = 1_000_000;

const clamp = (value: number, min: number, max: number) =>
    Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

export const list = query({
    args: { path: v.string() },
    handler: async (ctx, { path }) => {
        const ships = await ctx.db
            .query("ships")
            .withIndex("by_path", (q) => q.eq("path", path))
            .take(MAX_SHIPS_PER_PAGE);

        return ships.map(({ shipId, x, y, tilt, beam, updatedAt }) => ({
            shipId,
            x,
            y,
            tilt,
            beam,
            updatedAt,
        }));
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
        x: v.number(),
        y: v.number(),
        tilt: v.number(),
        beam: v.boolean(),
    },
    handler: async (ctx, { shipId, path, x, y, tilt, beam }) => {
        if (shipId.length > 64 || path.length > 256 || !path.startsWith("/")) {
            return;
        }

        const now = Date.now();
        const position = {
            path,
            x: clamp(x, 0, 1),
            y: clamp(y, 0, MAX_Y),
            tilt: clamp(tilt, -MAX_TILT, MAX_TILT),
            beam,
            updatedAt: now,
        };
        const ship = await ctx.db
            .query("ships")
            .withIndex("by_ship", (q) => q.eq("shipId", shipId))
            .unique();

        if (ship) {
            await ctx.db.patch(ship._id, position);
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

export const land = mutation({
    args: { shipId: v.string() },
    handler: async (ctx, { shipId }) => {
        const ship = await ctx.db
            .query("ships")
            .withIndex("by_ship", (q) => q.eq("shipId", shipId))
            .unique();

        if (ship) {
            await ctx.db.delete(ship._id);
        }
    },
});
