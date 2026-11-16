import type { ComponentMigration } from "../src/types.ts";
import { imageValidations } from "./shared.ts";

export function getServiceMigration(): ComponentMigration {
    return {
        component: "service",
        migrations: {
            1: (migration) => {
                const service = migration
                    .createContentType("service")
                    .name("Service")
                    .displayField("name");

                service
                    .createField("name")
                    .name("Name")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                service.createField("description").name("Description").type("Text").localized(true);

                service
                    .createField("image")
                    .name("Image")
                    .type("Link")
                    .linkType("Asset")
                    .validations(imageValidations);

                service.createField("price").name("Price").type("Symbol");
            },
        },
    };
}
