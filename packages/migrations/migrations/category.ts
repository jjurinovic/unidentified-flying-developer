import type { ComponentMigration } from "../src/types.ts";
import { slugValidations } from "./shared.ts";

export function getCategoryMigration(): ComponentMigration {
    return {
        component: "category",
        migrations: {
            1: (migration) => {
                const category = migration
                    .createContentType("category")
                    .name("Category")
                    .displayField("name");

                category
                    .createField("name")
                    .name("Name")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                category
                    .createField("slug")
                    .name("Slug")
                    .type("Symbol")
                    .required(true)
                    .localized(true)
                    .validations(slugValidations);

                category.changeFieldControl("slug", "builtin", "slugEditor");
            },
        },
    };
}
