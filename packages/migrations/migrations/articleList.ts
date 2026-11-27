import type { ComponentMigration } from "../src/types.ts";

export const getArticleListMigration = (): ComponentMigration => ({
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
        2: (migration) => {
            const articleList = migration.editContentType("articleList");

            articleList
                .createField("showCategoryFilter")
                .name("Show category filter")
                .type("Boolean");

            articleList.changeFieldControl("showCategoryFilter", "builtin", "boolean", {
                helpText: "Shows category chips above the list. Ignored when a category is set.",
            });
        },
        3: (migration) => {
            migration.editContentType("articleList").name("🧱 Block › Article list");
        },
        4: (migration) => {
            const articleList = migration.editContentType("articleList");

            articleList
                .createField("pageSize")
                .name("Page size")
                .type("Integer")
                .validations([{ range: { min: 1, max: 24 } }]);

            articleList.moveField("pageSize").afterField("limit");
            articleList.changeFieldControl("pageSize", "builtin", "numberEditor", {
                helpText:
                    "How many articles to show before the Show more button. Leave empty to show all at once.",
            });
        },
    },
});
