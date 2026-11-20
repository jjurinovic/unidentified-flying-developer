import type { ComponentMigration } from "../src/types.ts";

export const getTimelineMigration = (): ComponentMigration => ({
    component: "timeline",
    migrations: {
        1: (migration) => {
            const timeline = migration
                .createContentType("timeline")
                .name("Timeline")
                .description("A vertical list of steps, newest first.")
                .displayField("internalName");

            timeline
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            timeline.createField("title").name("Title").type("Symbol").localized(true);

            timeline
                .createField("entries")
                .name("Entries")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 1, max: 12 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["timelineEntry"] }],
                });

            timeline.changeFieldControl("entries", "builtin", "entryLinksEditor", {
                helpText: "Newest first. The first entry is marked as current.",
            });
        },
        2: (migration) => {
            migration.editContentType("timeline").name("🧱 Block › Timeline");
        },
    },
});
