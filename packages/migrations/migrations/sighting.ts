import type { ComponentMigration } from "../src/types.ts";

export const SIGHTING_KINDS = ["friday-deploy", "bug-0314", "ufo", "other"];

export const getSightingMigration = (): ComponentMigration => ({
    component: "sighting",
    migrations: {
        1: (migration) => {
            const sighting = migration
                .createContentType("sighting")
                .name("Sighting")
                .description(
                    "Sent by visitors through the guestbook form. Publish to show it on the site.",
                )
                .displayField("name");

            sighting
                .createField("name")
                .name("Name")
                .type("Symbol")
                .required(true)
                .validations([{ size: { min: 1, max: 40 } }]);

            sighting
                .createField("kind")
                .name("What was seen")
                .type("Symbol")
                .required(true)
                .validations([{ in: SIGHTING_KINDS }]);

            sighting
                .createField("location")
                .name("Location")
                .type("Symbol")
                .validations([{ size: { max: 40 } }]);

            sighting
                .createField("message")
                .name("Message")
                .type("Text")
                .required(true)
                .validations([{ size: { min: 1, max: 500 } }]);

            sighting.changeFieldControl("kind", "builtin", "dropdown");
        },
        2: (migration) => {
            migration.editContentType("sighting").name("🧱 Block › Guestbook › Sighting");
        },
    },
});
