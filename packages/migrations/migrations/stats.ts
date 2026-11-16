import type { ComponentMigration } from "../src/types.ts";

export function getStatsMigration(): ComponentMigration {
    return {
        component: "stats",
        migrations: {
            1: (migration) => {
                const stats = migration
                    .createContentType("stats")
                    .name("Stats")
                    .displayField("internalName");

                stats
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                stats.createField("title").name("Title").type("Symbol").localized(true);

                stats.createField("items").name("Items").type("Object").localized(true);

                stats.changeFieldControl("items", "builtin", "objectEditor", {
                    helpText: 'Array of { "label": string, "value": string }.',
                });
            },
        },
    };
}
