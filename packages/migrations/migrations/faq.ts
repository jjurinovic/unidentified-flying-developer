import type { ComponentMigration } from "../src/types.ts";

export const getFaqMigration = (): ComponentMigration => ({
    component: "faq",
    migrations: {
        1: (migration) => {
            const faq = migration
                .createContentType("faq")
                .name("🧱 Block › FAQ")
                .description("Answered questions from Ask the alien, picked by hand.")
                .displayField("internalName");

            faq.createField("internalName").name("Internal name").type("Symbol").required(true);

            faq.createField("title").name("Title").type("Symbol").localized(true);

            faq.createField("intro")
                .name("Intro")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 280 } }]);

            faq.createField("questions")
                .name("Questions")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 1, max: 20 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["question"] }],
                });

            faq.changeFieldControl("questions", "builtin", "entryLinksEditor", {
                helpText: "Questions without an answer are skipped.",
            });
        },
    },
});
