import type { ComponentMigration } from "../src/types.ts";
import { imageValidations, richTextEmbedValidations, slugValidations } from "./shared.ts";

export function getArticleMigration(): ComponentMigration {
    return {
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
                    .validations(slugValidations);

                article
                    .createField("teaser")
                    .name("Teaser")
                    .type("Text")
                    .localized(true)
                    .validations([{ size: { max: 200 } }]);

                article
                    .createField("heroImage")
                    .name("Hero image")
                    .type("Link")
                    .linkType("Asset")
                    .validations(imageValidations);

                article
                    .createField("body")
                    .name("Body")
                    .type("RichText")
                    .required(true)
                    .localized(true)
                    .validations(richTextEmbedValidations);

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
                    .createField("related")
                    .name("Related")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["article"] }],
                    })
                    .validations([{ size: { max: 3 } }]);

                article.createField("publishedAt").name("Published at").type("Date");

                article
                    .createField("seo")
                    .name("SEO")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["seo"] }]);

                article.changeFieldControl("slug", "builtin", "slugEditor");
            },
        },
    };
}
