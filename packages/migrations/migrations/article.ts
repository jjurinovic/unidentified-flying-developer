import type { ComponentMigration } from "../src/types.ts";
import {
    imageValidations,
    kebabCaseSlugPattern,
    richTextValidations,
    richTextWithTablesValidations,
    focalImageValidations,
    moveAssetToFocalImage,
} from "./shared.ts";

export const getArticleMigration = (): ComponentMigration => ({
    component: "article",
    migrations: {
        1: (migration) => {
            const article = migration
                .createContentType("article")
                .name("Article")
                .displayField("title");

            article
                .createField("title")
                .name("Title")
                .type("Symbol")
                .required(true)
                .localized(true);

            article
                .createField("slug")
                .name("Slug")
                .type("Symbol")
                .required(true)
                .localized(true)
                .validations([{ unique: true }, { regexp: { pattern: kebabCaseSlugPattern } }]);

            article.createField("publishedAt").name("Published at").type("Date").required(true);

            article
                .createField("teaser")
                .name("Teaser")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 200 } }]);

            article
                .createField("coverImage")
                .name("Cover image")
                .type("Link")
                .linkType("Asset")
                .validations(imageValidations);

            article
                .createField("body")
                .name("Body")
                .type("RichText")
                .required(true)
                .localized(true)
                .validations(richTextValidations);

            article
                .createField("author")
                .name("Author")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["author"] }]);

            article
                .createField("category")
                .name("Category")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["category"] }]);

            article
                .createField("seo")
                .name("SEO")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["seo"] }]);

            article.changeFieldControl("slug", "builtin", "slugEditor");
            article.changeFieldControl("teaser", "builtin", "multipleLine", {
                helpText: "Shown in article lists.",
            });
        },
        2: {
            migrate: (migration) => {
                const article = migration.editContentType("article");

                article
                    .createField("cover")
                    .name("Cover image")
                    .type("Link")
                    .linkType("Entry")
                    .validations(focalImageValidations);

                article.moveField("cover").afterField("coverImage");
            },

            content: (client) =>
                moveAssetToFocalImage(client, {
                    contentType: "article",
                    from: "coverImage",
                    to: "cover",
                }),
        },
        3: (migration) => {
            migration.editContentType("article").deleteField("coverImage");
        },
        4: (migration) => {
            const article = migration.editContentType("article");

            article
                .createField("tags")
                .name("Tags")
                .type("Array")
                .validations([{ size: { max: 4 } }])
                .items({ type: "Symbol", validations: [{ size: { max: 20 } }] });

            article.moveField("tags").afterField("category");
            article.changeFieldControl("tags", "builtin", "tagEditor", {
                helpText:
                    "Up to four, e.g. the stack: Next.js, Contentful. Shown on featured cards.",
            });
        },
        5: (migration) => {
            migration.editContentType("article").name("📄 Page › Article");
        },
        6: (migration) => {
            migration
                .editContentType("article")
                .editField("body")
                .validations(richTextWithTablesValidations);
        },
    },
});
