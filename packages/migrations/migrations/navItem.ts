import type { ComponentMigration } from "../src/types.ts";

export function getNavItemMigration(): ComponentMigration {
    return {
        component: "navItem",
        migrations: {
            1: (migration) => {
                const navItem = migration
                    .createContentType("navItem")
                    .name("Navigation item")
                    .displayField("internalName");

                navItem
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                navItem
                    .createField("label")
                    .name("Label")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                navItem
                    .createField("link")
                    .name("Link")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["link"] }]);

                navItem
                    .createField("children")
                    .name("Children")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["navItem"] }],
                    });

                navItem.changeFieldControl("children", "builtin", "entryLinksEditor", {
                    helpText: "One level of nesting only.",
                });
            },
        },
    };
}
