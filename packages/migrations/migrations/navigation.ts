import type { ComponentMigration } from "../src/types.ts";

export function getNavigationMigration(): ComponentMigration {
    return {
        component: "navigation",
        migrations: {
            1: (migration) => {
                const navigation = migration
                    .createContentType("navigation")
                    .name("Navigation")
                    .displayField("internalName");

                navigation
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                navigation
                    .createField("items")
                    .name("Items")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["navItem"] }],
                    });
            },
        },
    };
}
