import type { ComponentMigration } from "../src/types.ts";

export function getServiceGridMigration(): ComponentMigration {
    return {
        component: "serviceGrid",
        migrations: {
            1: (migration) => {
                const serviceGrid = migration
                    .createContentType("serviceGrid")
                    .name("Service grid")
                    .displayField("internalName");

                serviceGrid
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                serviceGrid.createField("title").name("Title").type("Symbol").localized(true);

                serviceGrid
                    .createField("services")
                    .name("Services")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["service"] }],
                    });
            },
        },
    };
}
