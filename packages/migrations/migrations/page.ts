import type { ComponentMigration } from "../src/types.ts";
import { slugValidations } from "./shared.ts";

export function getPageMigration(): ComponentMigration {
    return {
        component: "page",
        migrations: {
            1: (migration) => {
                const page = migration.createContentType("page").name("Page").displayField("title");

                page.createField("title")
                    .name("Title")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                page.createField("slug")
                    .name("Slug")
                    .type("Symbol")
                    .required(true)
                    .localized(true)
                    .validations(slugValidations);

                page.createField("description")
                    .name("Description")
                    .type("Symbol")
                    .localized(true)
                    .validations([{ size: { max: 160 } }]);

                page.createField("body").name("Body").type("RichText").localized(true);

                page.changeFieldControl("slug", "builtin", "slugEditor");
                page.changeFieldControl("description", "builtin", "singleLine", {
                    helpText: "Used as the meta description and in link previews.",
                });
            },
        },
    };
}
