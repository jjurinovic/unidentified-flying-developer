import type { ComponentMigration } from "../src/types.ts";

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
                    .validations([
                        { unique: true },
                        {
                            regexp: { pattern: "^(/|[a-z0-9]+(-[a-z0-9]+)*)$" },
                            message:
                                'Use "/" for the home page, otherwise lowercase letters, numbers and hyphens.',
                        },
                    ]);

                page.createField("hero")
                    .name("Hero")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["hero"] }]);

                page.createField("blocks")
                    .name("Blocks")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["richText", "articleList"] }],
                    });

                page.createField("seo")
                    .name("SEO")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["seo"] }]);

                page.changeFieldControl("slug", "builtin", "slugEditor", {
                    helpText: 'Use "/" for the home page.',
                });
            },
        },
    };
}
