import type { ComponentMigration } from "../src/types.ts";

export const getMissionMapMigration = (): ComponentMigration => ({
    component: "missionMap",
    migrations: {
        1: (migration) => {
            const missionMap = migration
                .createContentType("missionMap")
                .name("🧱 Block › Mission map")
                .description("A solar system with one planet per mission.")
                .displayField("internalName");

            missionMap
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            missionMap.createField("title").name("Title").type("Symbol").localized(true);

            missionMap
                .createField("missions")
                .name("Missions")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 1, max: 8 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["mission"] }],
                });

            missionMap.changeFieldControl("missions", "builtin", "entryLinksEditor", {
                helpText: "Up to eight. The first ones orbit closest to the sun.",
            });
        },
    },
});
