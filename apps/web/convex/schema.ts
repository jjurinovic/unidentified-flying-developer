import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    ships: defineTable({
        shipId: v.string(),
        path: v.string(),
        x: v.number(),
        y: v.number(),
        tilt: v.number(),
        beam: v.boolean(),
        updatedAt: v.number(),
    })
        .index("by_ship", ["shipId"])
        .index("by_path", ["path"])
        .index("by_updated", ["updatedAt"]),
});
