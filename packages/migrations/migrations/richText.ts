import type { ComponentMigration } from "../src/types.ts";
import { richTextValidations } from "./shared.ts";

export function getRichTextMigration(): ComponentMigration {
    return {
        component: "richText",
        migrations: {
            1: (migration) => {
                const richText = migration
                    .createContentType("richText")
                    .name("Rich text")
                    .displayField("internalName");

                richText
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                richText
                    .createField("body")
                    .name("Body")
                    .type("RichText")
                    .required(true)
                    .localized(true)
                    .validations(richTextValidations);
            },
        },
    };
}
