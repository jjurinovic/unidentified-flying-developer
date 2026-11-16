import type { ComponentMigration } from "../src/types.ts";

export function getFaqMigration(): ComponentMigration {
    return {
        component: "faq",
        migrations: {
            1: (migration) => {
                const faq = migration
                    .createContentType("faq")
                    .name("FAQ")
                    .displayField("internalName");

                faq.createField("internalName").name("Internal name").type("Symbol").required(true);

                faq.createField("title").name("Title").type("Symbol").localized(true);

                faq.createField("entries").name("Entries").type("Object").localized(true);

                faq.changeFieldControl("entries", "builtin", "objectEditor", {
                    helpText: 'Array of { "question": string, "answer": string }.',
                });
            },
        },
    };
}
