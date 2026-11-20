import type { ComponentMigration } from "../src/types.ts";

export const getTimelineEntryMigration = (): ComponentMigration => ({
    component: "timelineEntry",
    migrations: {
        1: (migration) => {
            const timelineEntry = migration
                .createContentType("timelineEntry")
                .name("Timeline entry")
                .description("One step in a timeline block.")
                .displayField("title");

            timelineEntry
                .createField("period")
                .name("Period")
                .type("Symbol")
                .required(true)
                .validations([{ size: { max: 24 } }]);

            timelineEntry
                .createField("title")
                .name("Title")
                .type("Symbol")
                .required(true)
                .localized(true);

            timelineEntry.createField("place").name("Place").type("Symbol").localized(true);

            timelineEntry
                .createField("description")
                .name("Description")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 280 } }]);

            timelineEntry.changeFieldControl("period", "builtin", "singleLine", {
                helpText: 'E.g. "2021 – now" or "2019".',
            });
            timelineEntry.changeFieldControl("place", "builtin", "singleLine", {
                helpText: "Company, team or location.",
            });
        },
        2: (migration) => {
            migration.editContentType("timelineEntry").name("🧱 Block › Timeline › Timeline entry");
        },
    },
});
