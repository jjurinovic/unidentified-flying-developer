import type { ComponentMigration } from "../src/types.ts";

export const getStatsMigration = (): ComponentMigration => ({
    component: "stats",
    migrations: {
        1: (migration) => {
            const stats = migration
                .createContentType("stats")
                .name("Stats")
                .description("A row of two to four big figures.")
                .displayField("internalName");

            stats.createField("internalName").name("Internal name").type("Symbol").required(true);

            stats.createField("title").name("Title").type("Symbol").localized(true);

            stats
                .createField("items")
                .name("Items")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 2, max: 4 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["stat"] }],
                });

            stats.changeFieldControl("title", "builtin", "singleLine", {
                helpText: 'Shown as a small label above the figures, e.g. "Case file #001".',
            });
        },
        2: (migration) => {
            migration.editContentType("stats").name("🧱 Block › Stats");
        },
    },
});
