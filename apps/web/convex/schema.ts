import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    ships: defineTable({
        shipId: v.string(),
        token: v.string(),
        path: v.string(),
        name: v.optional(v.string()),
        x: v.number(),
        y: v.number(),
        tilt: v.number(),
        beam: v.boolean(),
        firedAt: v.optional(v.number()),
        aimX: v.optional(v.number()),
        aimY: v.optional(v.number()),
        damage: v.optional(v.number()),
        destroyedAt: v.optional(v.number()),
        message: v.optional(v.string()),
        saidAt: v.optional(v.number()),
        updatedAt: v.number(),
    })
        .index("by_ship", ["shipId"])
        .index("by_token", ["token"])
        .index("by_path_updated", ["path", "updatedAt"])
        .index("by_updated", ["updatedAt"]),
});
