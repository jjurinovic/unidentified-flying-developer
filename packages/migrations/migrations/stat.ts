import type { ComponentMigration } from "../src/types.ts";

export const getStatMigration = (): ComponentMigration => ({
    component: "stat",
    migrations: {
        1: (migration) => {
            const stat = migration
                .createContentType("stat")
                .name("Stat")
                .description("One figure in a stats block.")
                .displayField("label");

            stat.createField("value")
                .name("Value")
                .type("Symbol")
                .required(true)
                .validations([{ size: { max: 12 } }]);

            stat.createField("label")
                .name("Label")
                .type("Symbol")
                .required(true)
                .localized(true)
                .validations([{ size: { max: 40 } }]);

            stat.changeFieldControl("value", "builtin", "singleLine", {
                helpText: 'Short and bold, e.g. "1 337", "03:14" or "∞".',
            });
        },
        2: (migration) => {
            migration.editContentType("stat").name("🧱 Block › Stats › Stat");
        },
    },
});
