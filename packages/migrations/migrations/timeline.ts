import type { ComponentMigration } from "../src/types.ts";

export function getTimelineMigration(): ComponentMigration {
    return {
        component: "timeline",
        migrations: {
            1: (migration) => {
                const timeline = migration
                    .createContentType("timeline")
                    .name("Timeline")
                    .displayField("internalName");

                timeline
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                timeline.createField("title").name("Title").type("Symbol").localized(true);

                timeline.createField("entries").name("Entries").type("Object").localized(true);

                timeline.changeFieldControl("entries", "builtin", "objectEditor", {
                    helpText: 'Array of { "year": string, "title": string, "text": string }.',
                });
            },
        },
    };
}
