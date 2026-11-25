import { v } from "convex/values";
import { internalMutation, mutation, query, type MutationCtx } from "./_generated/server";

const STALE_MS = 30_000;
const MAX_SHIPS_PER_PAGE = 20;
const MAX_PILOTS = 99;
const CLEANUP_BATCH = 100;
const MAX_TILT = 30;
const MAX_Y = 1_000_000;
const FIRE_COOLDOWN_MS = 200;
const SHOT_TRAVEL_MS = 2000;
const SHOT_RANGE = 1600;
const HULL_HITS = 2;
const NAME_LENGTH = 20;
const MESSAGE_LENGTH = 60;
const MESSAGE_MS = 5000;
const SAY_COOLDOWN_MS = 2000;
const LINK_PATTERN = /https?:\/\/|www\.|\.(com|net|org|io|co|me|ly|gg|xyz|ru|info|biz)\b/i;

const clamp = (value: number, min: number, max: number) =>
    Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

const ID_LENGTH = 64;

const findShip = (ctx: MutationCtx, shipId: string) =>
    ctx.db
        .query("ships")
        .withIndex("by_ship", (q) => q.eq("shipId", shipId))
        .unique();

const findOwnShip = (ctx: MutationCtx, token: string) =>
    ctx.db
        .query("ships")
        .withIndex("by_token", (q) => q.eq("token", token))
        .unique();

export const list = query({
    args: { path: v.string() },
    handler: async (ctx, { path }) => {
        const now = Date.now();
        const ships = await ctx.db
            .query("ships")
            .withIndex("by_path_updated", (q) => q.eq("path", path))
            .order("desc")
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
                message,
                saidAt,
                updatedAt,
            }) => ({
                id: shipId,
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
                message:
                    message !== undefined && saidAt !== undefined && now - saidAt < MESSAGE_MS
                        ? { text: message, at: saidAt }
                        : undefined,
                updatedAt,
            }),
        );
    },
});

export const count = query({
    args: {},
    handler: async (ctx) => {
        const ships = await ctx.db.query("ships").take(MAX_PILOTS);
        return ships.length;
    },
});

export const move = mutation({
    args: {
        shipId: v.string(),
        token: v.string(),
        path: v.string(),
        name: v.string(),
        x: v.number(),
        y: v.number(),
        tilt: v.number(),
        beam: v.boolean(),
    },
    handler: async (ctx, { shipId, token, path, name, x, y, tilt, beam }) => {
        const pilot = name.trim().slice(0, NAME_LENGTH);

        if (
            !pilot ||
            shipId.length > ID_LENGTH ||
            token.length < 32 ||
            token.length > ID_LENGTH ||
            path.length > 256 ||
            !path.startsWith("/")
        ) {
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
        const ship = await findOwnShip(ctx, token);

        if (ship) {
            if (ship.shipId === shipId && ship.destroyedAt === undefined) {
                await ctx.db.patch(ship._id, position);
            }
            return;
        }

        if (await findShip(ctx, shipId)) {
            return;
        }

        await ctx.db.insert("ships", { shipId, token, ...position });
    },
});

export const fire = mutation({
    args: { token: v.string(), aimX: v.number(), aimY: v.number() },
    handler: async (ctx, { token, aimX, aimY }) => {
        const ship = await findOwnShip(ctx, token);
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
    args: { token: v.string(), targetId: v.string() },
    handler: async (ctx, { token, targetId }) => {
        const [shooter, target] = await Promise.all([
            findOwnShip(ctx, token),
            findShip(ctx, targetId),
        ]);
        const now = Date.now();

        if (
            !shooter ||
            !target ||
            shooter._id === target._id ||
            shooter.firedAt === undefined ||
            shooter.destroyedAt !== undefined ||
            target.destroyedAt !== undefined ||
            shooter.path !== target.path ||
            now - shooter.firedAt > SHOT_TRAVEL_MS ||
            Math.abs(shooter.y - target.y) > SHOT_RANGE
        ) {
            return;
        }

        const damage = (target.damage ?? 0) + 1;
        await ctx.db.patch(shooter._id, { firedAt: undefined, aimX: undefined, aimY: undefined });
        await ctx.db.patch(
            target._id,
            damage >= HULL_HITS ? { damage, destroyedAt: now } : { damage },
        );
    },
});

export const say = mutation({
    args: { token: v.string(), message: v.string() },
    handler: async (ctx, { token, message }) => {
        const ship = await findOwnShip(ctx, token);
        const now = Date.now();
        const text = message
            .replaceAll(/\p{Cc}/gu, "")
            .replaceAll(/\s+/g, " ")
            .trim()
            .slice(0, MESSAGE_LENGTH);

        if (
            !ship ||
            !text ||
            ship.destroyedAt !== undefined ||
            LINK_PATTERN.test(text) ||
            now - (ship.saidAt ?? 0) < SAY_COOLDOWN_MS
        ) {
            return;
        }

        await ctx.db.patch(ship._id, { message: text, saidAt: now });
    },
});

export const land = mutation({
    args: { token: v.string() },
    handler: async (ctx, { token }) => {
        const ship = await findOwnShip(ctx, token);

        if (ship) {
            await ctx.db.delete(ship._id);
        }
    },
});

export const clearStale = internalMutation({
    args: {},
    handler: async (ctx) => {
        const stale = await ctx.db
            .query("ships")
            .withIndex("by_updated", (q) => q.lt("updatedAt", Date.now() - STALE_MS))
            .take(CLEANUP_BATCH);

        for (const { _id } of stale) {
            await ctx.db.delete(_id);
        }
    },
});
