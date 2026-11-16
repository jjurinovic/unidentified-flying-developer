import type { ComponentMigration } from "../src/types.ts";

export function getArticleListMigration(): ComponentMigration {
    return {
        component: "articleList",
        migrations: {
            1: (migration) => {
                const articleList = migration
                    .createContentType("articleList")
                    .name("Article list")
                    .description("Shows the newest articles, optionally from one category.")
                    .displayField("internalName");

                articleList
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                articleList.createField("title").name("Title").type("Symbol").localized(true);

                articleList
                    .createField("limit")
                    .name("Limit")
                    .type("Integer")
                    .validations([{ range: { min: 1, max: 50 } }]);

                articleList
                    .createField("category")
                    .name("Category")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["category"] }]);

                articleList.changeFieldControl("limit", "builtin", "numberEditor", {
                    helpText: "Leave empty to show all articles.",
                });
                articleList.changeFieldControl("category", "builtin", "entryLinkEditor", {
                    helpText: "Leave empty to show articles from all categories.",
                });
            },
        },
    };
}
