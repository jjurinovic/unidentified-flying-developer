import type { ComponentMigration } from "../src/types.ts";
import { richTextEmbedValidations } from "./shared.ts";

export function getRichTextSectionMigration(): ComponentMigration {
    return {
        component: "richTextSection",
        migrations: {
            1: (migration) => {
                const richTextSection = migration
                    .createContentType("richTextSection")
                    .name("Rich text section")
                    .displayField("internalName");

                richTextSection
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                richTextSection
                    .createField("body")
                    .name("Body")
                    .type("RichText")
                    .required(true)
                    .localized(true)
                    .validations(richTextEmbedValidations);
            },
        },
    };
}
